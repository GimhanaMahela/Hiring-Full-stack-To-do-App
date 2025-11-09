import { Request, Response, NextFunction } from 'express';
import { Todo } from '../models/Todo';
import { CustomError } from '../middleware/errorHandler';
import { CreateTodoRequest, UpdateTodoRequest, TodoResponse } from '../types/todo';

export class TodoController {
  // Get all todos
  public static async getAllTodos(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const todos = await Todo.find().sort({ createdAt: -1 });
      
      const response: TodoResponse[] = todos.map(todo => ({
        _id: todo._id.toString(),
        title: todo.title,
        description: todo.description,
        done: todo.done,
        createdAt: todo.createdAt.toISOString(),
        updatedAt: todo.updatedAt.toISOString(),
      }));

      res.status(200).json({
        status: 'success',
        results: todos.length,
        data: {
          todos: response,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Create a new todo
  public static async createTodo(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { title, description }: CreateTodoRequest = req.body;

      const todo = await Todo.create({
        title: title.trim(),
        description: description?.trim(),
      });

      const response: TodoResponse = {
        _id: todo._id.toString(),
        title: todo.title,
        description: todo.description,
        done: todo.done,
        createdAt: todo.createdAt.toISOString(),
        updatedAt: todo.updatedAt.toISOString(),
      };

      res.status(201).json({
        status: 'success',
        data: {
          todo: response,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Update a todo
  public static async updateTodo(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { title, description }: UpdateTodoRequest = req.body;

      const todo = await Todo.findById(id);
      if (!todo) {
        return next(new CustomError('Todo not found', 404));
      }

      if (title) todo.title = title.trim();
      if (description !== undefined) todo.description = description?.trim();

      await todo.save();

      const response: TodoResponse = {
        _id: todo._id.toString(),
        title: todo.title,
        description: todo.description,
        done: todo.done,
        createdAt: todo.createdAt.toISOString(),
        updatedAt: todo.updatedAt.toISOString(),
      };

      res.status(200).json({
        status: 'success',
        data: {
          todo: response,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Toggle done status
  public static async toggleDone(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const todo = await Todo.findById(id);
      if (!todo) {
        return next(new CustomError('Todo not found', 404));
      }

      todo.done = !todo.done;
      await todo.save();

      const response: TodoResponse = {
        _id: todo._id.toString(),
        title: todo.title,
        description: todo.description,
        done: todo.done,
        createdAt: todo.createdAt.toISOString(),
        updatedAt: todo.updatedAt.toISOString(),
      };

      res.status(200).json({
        status: 'success',
        data: {
          todo: response,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Delete a todo
  public static async deleteTodo(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const todo = await Todo.findByIdAndDelete(id);
      if (!todo) {
        return next(new CustomError('Todo not found', 404));
      }

      res.status(204).json({
        status: 'success',
        data: null,
      });
    } catch (error) {
      next(error);
    }
  }
}