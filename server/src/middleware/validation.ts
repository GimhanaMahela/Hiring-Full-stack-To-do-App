import { Request, Response, NextFunction } from 'express';
import { CustomError } from './errorHandler';

export const validateTodoCreate = (_req: Request, _res: Response, next: NextFunction): void => {
  const { title } = _req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return next(new CustomError('Title is required and must be a non-empty string', 400));
  }

  if (title.length > 100) {
    return next(new CustomError('Title cannot exceed 100 characters', 400));
  }

  if (_req.body.description && _req.body.description.length > 500) {
    return next(new CustomError('Description cannot exceed 500 characters', 400));
  }

  next();
};

export const validateTodoUpdate = (_req: Request, _res: Response, next: NextFunction): void => {
  const { title, description } = _req.body;

  if (title && (typeof title !== 'string' || title.trim().length === 0)) {
    return next(new CustomError('Title must be a non-empty string', 400));
  }

  if (title && title.length > 100) {
    return next(new CustomError('Title cannot exceed 100 characters', 400));
  }

  if (description && description.length > 500) {
    return next(new CustomError('Description cannot exceed 500 characters', 400));
  }

  next();
};