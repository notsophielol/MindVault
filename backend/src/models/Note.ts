import mongoose, { Document, Schema } from 'mongoose';

export interface INote extends Document {
  title: string;
  content: string;
  summary?: string;
  tags: string[];
  category: mongoose.Types.ObjectId;
  author: mongoose.Types.ObjectId;
  isPublic: boolean;
  isPinned: boolean;
  wordCount: number;
  readingTime: number;
  embedding?: number[];
  lastModified: Date;
  createdAt: Date;
  updatedAt: Date;
}

const NoteSchema = new Schema<INote>({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    maxlength: [50000, 'Content cannot exceed 50,000 characters']
  },
  summary: {
    type: String,
    maxlength: [500, 'Summary cannot exceed 500 characters']
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true,
    maxlength: [30, 'Tag cannot exceed 30 characters']
  }],
  category: {
    type: Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required']
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Author is required']
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  isPinned: {
    type: Boolean,
    default: false
  },
  wordCount: {
    type: Number,
    default: 0
  },
  readingTime: {
    type: Number,
    default: 0
  },
  embedding: {
    type: [Number],
    default: undefined
  },
  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Calculate word count and reading time before saving
NoteSchema.pre('save', function(next) {
  if (this.isModified('content')) {
    // Calculate word count (simple word count)
    const words = this.content.trim().split(/\s+/).filter(word => word.length > 0);
    this.wordCount = words.length;
    
    // Calculate reading time (average 200 words per minute)
    this.readingTime = Math.ceil(this.wordCount / 200);
    
    // Update last modified
    this.lastModified = new Date();
  }
  next();
});

// Index for better search performance
NoteSchema.index({ title: 'text', content: 'text', tags: 'text' });
NoteSchema.index({ author: 1, createdAt: -1 });
NoteSchema.index({ category: 1 });
NoteSchema.index({ tags: 1 });
NoteSchema.index({ isPinned: -1, lastModified: -1 });

export default mongoose.model<INote>('Note', NoteSchema);
