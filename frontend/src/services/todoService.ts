import type { CreateTodoRequest, Todo, UpdateTodoRequest } from '../types/todo';
import { apiDelete, apiGet, apiPost, apiPut } from './apiClient';

export const todoService = {
  async getTodos(): Promise<Todo[]> {
    const response = await apiGet<{ data: Todo[] }>('/todos');
    return response.data;
  },

  async getTodoById(id: string): Promise<Todo> {
    const response = await apiGet<{ data: Todo }>(`/todos/${id}`);
    return response.data;
  },

  async createTodo(todoData: CreateTodoRequest): Promise<Todo> {
    const response = await apiPost<{ data: Todo }>('/todos', todoData);
    return response.data;
  },

  async updateTodo(id: string, updateData: UpdateTodoRequest): Promise<Todo> {
    const response = await apiPut<{ data: Todo }>(`/todos/${id}`, updateData);
    return response.data;
  },

  async deleteTodo(id: string): Promise<void> {
    await apiDelete<void>(`/todos/${id}`);
  },
};
