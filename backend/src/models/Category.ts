import mongoose, { Document, Schema } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  description?: string;
  color: string;
  icon?: string;
  author: mongoose.Types.ObjectId;
  noteCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
    maxlength: [50, 'Category name cannot exceed 50 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [200, 'Description cannot exceed 200 characters']
  },
  color: {
    type: String,
    required: [true, 'Color is required'],
    match: [/^#[0-9A-F]{6}$/i, 'Color must be a valid hex color']
  },
  icon: {
    type: String,
    trim: true,
    maxlength: [50, 'Icon name cannot exceed 50 characters']
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Author is required']
  },
  noteCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Update note count when notes are added/removed
CategorySchema.methods.updateNoteCount = async function() {
  const Note = mongoose.model('Note');
  const count = await Note.countDocuments({ category: this._id });
  this.noteCount = count;
  await this.save();
};

// Index for better performance
CategorySchema.index({ author: 1, name: 1 });
CategorySchema.index({ author: 1, createdAt: -1 });

export default mongoose.model<ICategory>('Category', CategorySchema);
