import express from 'express';
import { body, validationResult } from 'express-validator';
import Category from '../models/Category';
import Note from '../models/Note';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler, createError } from '../middleware/errorHandler';

const router = express.Router();

// Get all categories for user
router.get('/', asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const userId = req.user!._id;

  const categories = await Category.find({ author: userId })
    .sort({ createdAt: -1 })
    .lean();

  res.json({
    success: true,
    data: { categories }
  });
}));

// Get single category
router.get('/:id', asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const { id } = req.params;
  const userId = req.user!._id;

  const category = await Category.findOne({ _id: id, author: userId }).lean();

  if (!category) {
    throw createError('Category not found', 404);
  }

  res.json({
    success: true,
    data: { category }
  });
}));

// Create new category
router.post('/', [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 50 })
    .withMessage('Name cannot exceed 50 characters'),
  body('description')
    .optional()
    .isLength({ max: 200 })
    .withMessage('Description cannot exceed 200 characters'),
  body('color')
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('Color must be a valid hex color'),
  body('icon')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Icon name cannot exceed 50 characters')
], asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const { name, description, color, icon } = req.body;
  const userId = req.user!._id;

  // Check if category name already exists for this user
  const existingCategory = await Category.findOne({ name, author: userId });
  if (existingCategory) {
    throw createError('Category with this name already exists', 400);
  }

  const category = new Category({
    name,
    description,
    color,
    icon,
    author: userId
  });

  await category.save();

  res.status(201).json({
    success: true,
    message: 'Category created successfully',
    data: { category }
  });
}));

// Update category
router.put('/:id', [
  body('name')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Name cannot exceed 50 characters'),
  body('description')
    .optional()
    .isLength({ max: 200 })
    .withMessage('Description cannot exceed 200 characters'),
  body('color')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('Color must be a valid hex color'),
  body('icon')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Icon name cannot exceed 50 characters')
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

  // If updating name, check for duplicates
  if (updateData.name) {
    const existingCategory = await Category.findOne({ 
      name: updateData.name, 
      author: userId,
      _id: { $ne: id }
    });
    if (existingCategory) {
      throw createError('Category with this name already exists', 400);
    }
  }

  const category = await Category.findOneAndUpdate(
    { _id: id, author: userId },
    { $set: updateData },
    { new: true, runValidators: true }
  );

  if (!category) {
    throw createError('Category not found', 404);
  }

  res.json({
    success: true,
    message: 'Category updated successfully',
    data: { category }
  });
}));

// Delete category
router.delete('/:id', asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const { id } = req.params;
  const userId = req.user!._id;

  // Check if category has notes
  const noteCount = await Note.countDocuments({ category: id, author: userId });
  if (noteCount > 0) {
    throw createError('Cannot delete category with existing notes', 400);
  }

  const category = await Category.findOneAndDelete({ _id: id, author: userId });
  if (!category) {
    throw createError('Category not found', 404);
  }

  res.json({
    success: true,
    message: 'Category deleted successfully'
  });
}));

// Get category with notes
router.get('/:id/notes', asyncHandler(async (req: AuthRequest, res: express.Response) => {
  const { id } = req.params;
  const userId = req.user!._id;
  const { page = 1, limit = 10 } = req.query;

  // Verify category exists and belongs to user
  const category = await Category.findOne({ _id: id, author: userId });
  if (!category) {
    throw createError('Category not found', 404);
  }

  const skip = (Number(page) - 1) * Number(limit);

  const notes = await Note.find({ category: id, author: userId })
    .populate('category', 'name color icon')
    .sort({ isPinned: -1, lastModified: -1 })
    .skip(skip)
    .limit(Number(limit))
    .lean();

  const total = await Note.countDocuments({ category: id, author: userId });

  res.json({
    success: true,
    data: {
      category,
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

export default router;
