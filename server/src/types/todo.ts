import { Document, ObjectId } from 'mongoose';

export interface ITodo {
  title: string;
  description?: string;
  done: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITodoDocument extends ITodo, Document {
  _id: ObjectId;
}

export interface CreateTodoRequest {
  title: string;
  description?: string;
}

export interface UpdateTodoRequest {
  title?: string;
  description?: string;
}

export interface TodoResponse {
  _id: string;
  title: string;
  description: string | undefined;
  done: boolean;
  createdAt: string;
  updatedAt: string;
}