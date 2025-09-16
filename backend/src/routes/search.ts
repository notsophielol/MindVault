import express from 'express';
import { query, validationResult } from 'express-validator';
import Note from '../models/Note';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler, createError } from '../middleware/errorHandler';
import { searchWithAI } from '../services/aiService';

const router = express.Router();

// Search notes
router.get('/', [
  query('q')
    .notEmpty()
    .withMessage('Search query is required')
    .isLength({ min: 1, max: 100 })
    .withMessage('Search query must be between 1 and 100 characters'),
  query('type')
    .optional()
    .isIn(['text', 'ai'])
    .withMessage('Search type must be text or ai'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 and 50')
], asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const { q, type = 'text', page = 1, limit = 10 } = req.query;
  const userId = req.user!._id;
  const skip = (Number(page) - 1) * Number(limit);

  let results;

  if (type === 'ai' && process.env.OPENAI_API_KEY) {
    // AI-powered semantic search
    results = await searchWithAI(q as string, userId, skip, Number(limit));
  } else {
    // Traditional text search
    results = await performTextSearch(q as string, userId, skip, Number(limit));
  }

  res.json({
    success: true,
    data: {
      query: q,
      type,
      ...results
    }
  });
}));

// Get search suggestions
router.get('/suggestions', [
  query('q')
    .notEmpty()
    .withMessage('Search query is required')
    .isLength({ min: 1, max: 50 })
    .withMessage('Search query must be between 1 and 50 characters')
], asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const { q } = req.query;
  const userId = req.user!._id;

  // Get suggestions from note titles and tags
  const suggestions = await Note.aggregate([
    {
      $match: {
        author: userId,
        $or: [
          { title: { $regex: q, $options: 'i' } },
          { tags: { $regex: q, $options: 'i' } }
        ]
      }
    },
    {
      $project: {
        title: 1,
        tags: 1,
        score: {
          $add: [
            { $cond: [{ $regexMatch: { input: '$title', regex: q, options: 'i' } }, 2, 0] },
            { $cond: [{ $regexMatch: { input: '$tags', regex: q, options: 'i' } }, 1, 0] }
          ]
        }
      }
    },
    {
      $sort: { score: -1, title: 1 }
    },
    {
      $limit: 10
    }
  ]);

  // Extract unique suggestions
  const titleSuggestions = [...new Set(suggestions.map(s => s.title))];
  const tagSuggestions = [...new Set(suggestions.flatMap(s => s.tags))];

  res.json({
    success: true,
    data: {
      suggestions: {
        titles: titleSuggestions.slice(0, 5),
        tags: tagSuggestions.slice(0, 5)
      }
    }
  });
}));

// Get popular tags
router.get('/tags', asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const userId = req.user!._id;

  const popularTags = await Note.aggregate([
    { $match: { author: userId } },
    { $unwind: '$tags' },
    { $group: { _id: '$tags', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 20 }
  ]);

  res.json({
    success: true,
    data: {
      tags: popularTags.map(tag => ({
        name: tag._id,
        count: tag.count
      }))
    }
  });
}));

// Helper function for text search
async function performTextSearch(query: string, userId: string, skip: number, limit: number) {
  const searchQuery = {
    author: userId,
    $or: [
      { title: { $regex: query, $options: 'i' } },
      { content: { $regex: query, $options: 'i' } },
      { tags: { $regex: query, $options: 'i' } }
    ]
  };

  const notes = await Note.find(searchQuery)
    .populate('category', 'name color icon')
    .sort({ isPinned: -1, lastModified: -1 })
    .skip(skip)
    .limit(limit)
    .lean();

  const total = await Note.countDocuments(searchQuery);

  return {
    notes,
    pagination: {
      page: Math.floor(skip / limit) + 1,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  };
}

export default router;
