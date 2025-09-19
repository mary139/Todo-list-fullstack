import { useCallback } from 'react';
import { useTodoContext } from '../contexts/TodoContext';
import { todoService } from '../services/todoService';
import type {
  CreateTodoRequest,
  TodoFilter,
  UpdateTodoRequest,
} from '../types/todo';

export function useTodos() {
  const { state, dispatch } = useTodoContext();

  const fetchTodos = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });

      const todos = await todoService.getTodos();
      dispatch({ type: 'SET_TODOS', payload: todos });
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        payload:
          error instanceof Error ? error.message : 'Failed to fetch todos',
      });
    }
  }, [dispatch]);

  const createTodo = useCallback(
    async (todoData: CreateTodoRequest) => {
      try {
        dispatch({ type: 'SET_ERROR', payload: null });

        const newTodo = await todoService.createTodo(todoData);
        dispatch({ type: 'ADD_TODO', payload: newTodo });
        return newTodo;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Failed to create todo';
        dispatch({ type: 'SET_ERROR', payload: errorMessage });
        throw error;
      }
    },
    [dispatch]
  );

  const updateTodo = useCallback(
    async (id: string, updateData: UpdateTodoRequest) => {
      try {
        dispatch({ type: 'SET_ERROR', payload: null });

        const updatedTodo = await todoService.updateTodo(id, updateData);
        if (updatedTodo) {
          dispatch({ type: 'UPDATE_TODO', payload: updatedTodo });
        }
        return updatedTodo;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Failed to update todo';
        dispatch({ type: 'SET_ERROR', payload: errorMessage });
        throw error;
      }
    },
    [dispatch]
  );

  const deleteTodo = useCallback(
    async (id: string) => {
      try {
        dispatch({ type: 'SET_ERROR', payload: null });

        await todoService.deleteTodo(id);
        dispatch({ type: 'DELETE_TODO', payload: id });
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Failed to delete todo';
        dispatch({ type: 'SET_ERROR', payload: errorMessage });
        throw error;
      }
    },
    [dispatch]
  );

  const setFilter = useCallback(
    (filter: TodoFilter) => {
      dispatch({ type: 'SET_FILTER', payload: filter });
    },
    [dispatch]
  );

  const filteredTodos = state.todos.filter((todo) => {
    switch (state.filter) {
      case 'done':
        return todo.done;
      case 'not-done':
        return !todo.done;
      default:
        return true;
    }
  });

  return {
    todos: filteredTodos,
    allTodos: state.todos,
    loading: state.loading,
    error: state.error,
    filter: state.filter,
    fetchTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    setFilter,
  };
}
