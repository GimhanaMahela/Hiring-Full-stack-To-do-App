import { Router } from 'express';
import { TodoController } from '../controllers/todoController';
import { validateTodoCreate, validateTodoUpdate } from '../middleware/validation';

const router = Router();

router
  .route('/')
  .get(TodoController.getAllTodos)
  .post(validateTodoCreate, TodoController.createTodo);

router
  .route('/:id')
  .put(validateTodoUpdate, TodoController.updateTodo)
  .delete(TodoController.deleteTodo);

router
  .route('/:id/done')
  .patch(TodoController.toggleDone);

export const todoRoutes = router;