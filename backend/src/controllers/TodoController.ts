import { Request, Response } from 'express';
import { promises as fs } from 'fs';
import path from 'path';
import { z } from 'zod';
import { Todo } from '../models/Todo';
import { createTodoSchema, updateTodoSchema } from '../schemas/todoSchemas';
import { generateUUID } from '../utils/uuid';

const DATA_FILE = path.join(process.cwd(), 'data', 'todos.json');
const DATA_DIR = path.dirname(DATA_FILE);

export class TodoController {
  private async ensureDataDirectory(): Promise<void> {
    try {
      await fs.access(DATA_DIR);
    } catch {
      await fs.mkdir(DATA_DIR, { recursive: true });
    }
  }

  private async readTodos(): Promise<Todo[]> {
    try {
      await this.ensureDataDirectory();
      const data = await fs.readFile(DATA_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  private async writeTodos(todos: Todo[]): Promise<void> {
    await this.ensureDataDirectory();
    const tempFile = `${DATA_FILE}.tmp`;
    const data = JSON.stringify(todos, null, 2);

    try {
      await fs.writeFile(tempFile, data, 'utf-8');
      await fs.rename(tempFile, DATA_FILE);
    } catch (error) {
      try {
        await fs.unlink(tempFile);
      } catch {
        // Ignore cleanup errors
      }
      throw error;
    }
  }

  getAllTodos = async (req: Request, res: Response): Promise<void> => {
    try {
      const todos = await this.readTodos();
      res.status(200).json({
        success: true,
        data: todos,
        count: todos.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch todos',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  getTodoById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const todos = await this.readTodos();
      const todo = todos.find((t) => t.id === id);

      if (!todo) {
        res.status(404).json({
          success: false,
          message: 'Todo not found',
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: todo,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch todo',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  createTodo = async (req: Request, res: Response): Promise<void> => {
    try {
      const validatedData = createTodoSchema.parse(req.body);
      const todos = await this.readTodos();
      const now = new Date().toISOString();

      const newTodo: Todo = {
        id: generateUUID(),
        ...validatedData,
        done: false,
        createdAt: now,
        updatedAt: now,
      };

      todos.push(newTodo);
      await this.writeTodos(todos);

      res.status(201).json({
        success: true,
        data: newTodo,
        message: 'Todo created successfully',
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: error.errors.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        });
        return;
      }

      res.status(500).json({
        success: false,
        message: 'Failed to create todo',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  updateTodo = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const validatedData = updateTodoSchema.parse(req.body);

      const todos = await this.readTodos();
      const todoIndex = todos.findIndex((t) => t.id === id);

      if (todoIndex === -1) {
        res.status(404).json({
          success: false,
          message: 'Todo not found',
        });
        return;
      }

      const updatedTodo: Todo = {
        ...todos[todoIndex],
        ...validatedData,
        updatedAt: new Date().toISOString(),
      };

      todos[todoIndex] = updatedTodo;
      await this.writeTodos(todos);

      res.status(200).json({
        success: true,
        data: updatedTodo,
        message: 'Todo updated successfully',
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: error.errors.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        });
        return;
      }

      res.status(500).json({
        success: false,
        message: 'Failed to update todo',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  deleteTodo = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const todos = await this.readTodos();
      const todoIndex = todos.findIndex((t) => t.id === id);

      if (todoIndex === -1) {
        res.status(404).json({
          success: false,
          message: 'Todo not found',
        });
        return;
      }

      todos.splice(todoIndex, 1);
      await this.writeTodos(todos);

      res.status(200).json({
        success: true,
        message: 'Todo deleted successfully',
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to delete todo',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };
}
