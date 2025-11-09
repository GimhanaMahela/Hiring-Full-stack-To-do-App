import { Schema, model } from 'mongoose';
import { ITodoDocument } from '../types/todo';

const todoSchema = new Schema<ITodoDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    done: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_, ret: any) => {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Index for better query performance
todoSchema.index({ createdAt: -1 });
todoSchema.index({ done: 1 });

export const Todo = model<ITodoDocument>('Todo', todoSchema);