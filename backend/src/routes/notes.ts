import express from 'express';
import { body, query, validationResult } from 'express-validator';
import Note from '../models/Note';
import Category from '../models/Category';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler, createError } from '../middleware/errorHandler';

const router = express.Router();

// Get all notes for user
router.get('/', [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('category')
    .optional()
    .isMongoId()
    .withMessage('Category must be a valid ID'),
  query('tag')
    .optional()
    .isString()
    .withMessage('Tag must be a string'),
  query('search')
    .optional()
    .isString()
    .withMessage('Search must be a string'),
  query('sortBy')
    .optional()
    .isIn(['createdAt', 'updatedAt', 'title', 'lastModified'])
    .withMessage('Sort by must be one of: createdAt, updatedAt, title, lastModified'),
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Sort order must be asc or desc')
], asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const {
    page = 1,
    limit = 10,
    category,
    tag,
    search,
    sortBy = 'lastModified',
    sortOrder = 'desc'
  } = req.query;

  const userId = req.user!._id;
  const skip = (Number(page) - 1) * Number(limit);

  // Build filter object
  const filter: any = { author: userId };

  if (category) {
    filter.category = category;
  }

  if (tag) {
    filter.tags = { $in: [tag] };
  }

  if (search) {
    filter.$text = { $search: search };
  }

  // Build sort object
  const sort: any = {};
  sort[sortBy as string] = sortOrder === 'asc' ? 1 : -1;

  // If sorting by lastModified, also sort by isPinned
  if (sortBy === 'lastModified') {
    sort.isPinned = -1;
  }

  const notes = await Note.find(filter)
    .populate('category', 'name color icon')
    .sort(sort)
    .skip(skip)
    .limit(Number(limit))
    .lean();

  const total = await Note.countDocuments(filter);

  res.json({
    success: true,
    data: {
      notes,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    }
  });
}));

// Get single note
router.get('/:id', [
  query('id').isMongoId().withMessage('Invalid note ID')
], asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const { id } = req.params;
  const userId = req.user!._id;

  const note = await Note.findOne({ _id: id, author: userId })
    .populate('category', 'name color icon')
    .lean();

  if (!note) {
    throw createError('Note not found', 404);
  }

  res.json({
    success: true,
    data: { note }
  });
}));

// Create new note
router.post('/', [
  body('title')
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),
  body('content')
    .notEmpty()
    .withMessage('Content is required')
    .isLength({ max: 50000 })
    .withMessage('Content cannot exceed 50,000 characters'),
  body('category')
    .isMongoId()
    .withMessage('Category must be a valid ID'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('isPublic')
    .optional()
    .isBoolean()
    .withMessage('isPublic must be a boolean'),
  body('isPinned')
    .optional()
    .isBoolean()
    .withMessage('isPinned must be a boolean')
], asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const { title, content, category, tags = [], isPublic = false, isPinned = false } = req.body;
  const userId = req.user!._id;

  // Verify category belongs to user
  const categoryDoc = await Category.findOne({ _id: category, author: userId });
  if (!categoryDoc) {
    throw createError('Category not found', 404);
  }

  const note = new Note({
    title,
    content,
    category,
    tags: tags.map((tag: string) => tag.toLowerCase().trim()),
    isPublic,
    isPinned,
    author: userId
  });

  await note.save();
  await note.populate('category', 'name color icon');

  // Update category note count
  await categoryDoc.updateNoteCount();

  res.status(201).json({
    success: true,
    message: 'Note created successfully',
    data: { note }
  });
}));

// Update note
router.put('/:id', [
  body('title')
    .optional()
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),
  body('content')
    .optional()
    .isLength({ max: 50000 })
    .withMessage('Content cannot exceed 50,000 characters'),
  body('category')
    .optional()
    .isMongoId()
    .withMessage('Category must be a valid ID'),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('isPublic')
    .optional()
    .isBoolean()
    .withMessage('isPublic must be a boolean'),
  body('isPinned')
    .optional()
    .isBoolean()
    .withMessage('isPinned must be a boolean')
], asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const { id } = req.params;
  const userId = req.user!._id;
  const updateData = req.body;

  // If updating category, verify it belongs to user
  if (updateData.category) {
    const categoryDoc = await Category.findOne({ _id: updateData.category, author: userId });
    if (!categoryDoc) {
      throw createError('Category not found', 404);
    }
  }

  // Process tags
  if (updateData.tags) {
    updateData.tags = updateData.tags.map((tag: string) => tag.toLowerCase().trim());
  }

  const note = await Note.findOneAndUpdate(
    { _id: id, author: userId },
    { $set: updateData },
    { new: true, runValidators: true }
  ).populate('category', 'name color icon');

  if (!note) {
    throw createError('Note not found', 404);
  }

  res.json({
    success: true,
    message: 'Note updated successfully',
    data: { note }
  });
}));

// Delete note
router.delete('/:id', asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const { id } = req.params;
  const userId = req.user!._id;

  const note = await Note.findOneAndDelete({ _id: id, author: userId });
  if (!note) {
    throw createError('Note not found', 404);
  }

  // Update category note count
  const category = await Category.findById(note.category);
  if (category) {
    await category.updateNoteCount();
  }

  res.json({
    success: true,
    message: 'Note deleted successfully'
  });
}));

// Toggle pin status
router.patch('/:id/pin', asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const { id } = req.params;
  const userId = req.user!._id;

  const note = await Note.findOneAndUpdate(
    { _id: id, author: userId },
    [{ $set: { isPinned: { $not: '$isPinned' } } }],
    { new: true }
  ).populate('category', 'name color icon');

  if (!note) {
    throw createError('Note not found', 404);
  }

  res.json({
    success: true,
    message: `Note ${note.isPinned ? 'pinned' : 'unpinned'} successfully`,
    data: { note }
  });
}));

export default router;
