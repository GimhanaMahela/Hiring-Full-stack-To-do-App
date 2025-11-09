import axios from 'axios';
import { Todo, CreateTodoRequest, UpdateTodoRequest } from '../types/todo';

// Create axios instance with base URL
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// API Response types
interface ApiResponse<T> {
  status: string;
  data: T;
  results?: number;
}

interface TodosResponse {
  todos: Todo[];
}

interface TodoResponse {
  todo: Todo;
}

// API functions
export const todoApi = {
  // Get all todos
  fetchTodos: async (): Promise<Todo[]> => {
    const response = await api.get<ApiResponse<TodosResponse>>('/todos');
    return response.data.data.todos;
  },

  // Create a new todo
  createTodo: async (data: CreateTodoRequest): Promise<Todo> => {
    const response = await api.post<ApiResponse<TodoResponse>>('/todos', data);
    return response.data.data.todo;
  },

  // Update a todo
  updateTodo: async (id: string, data: UpdateTodoRequest): Promise<Todo> => {
    const response = await api.put<ApiResponse<TodoResponse>>(`/todos/${id}`, data);
    return response.data.data.todo;
  },

  // Toggle todo done status
  toggleTodo: async (id: string): Promise<Todo> => {
    const response = await api.patch<ApiResponse<TodoResponse>>(`/todos/${id}/done`);
    return response.data.data.todo;
  },

  // Delete a todo
  deleteTodo: async (id: string): Promise<void> => {
    await api.delete(`/todos/${id}`);
  },
};

export default api;