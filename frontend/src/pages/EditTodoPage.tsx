import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TodoForm } from '../components/TodoForm';
import { useTodos } from '../hooks/useTodos';
import { todoService } from '../services/todoService';
import type { Todo, UpdateTodoRequest } from '../types/todo';

export function EditTodoPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { updateTodo, loading } = useTodos();
  const [todo, setTodo] = useState<Todo | null>(null);
  const [loadingTodo, setLoadingTodo] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTodo = async () => {
      if (!id) {
        setError('Invalid todo ID');
        setLoadingTodo(false);
        return;
      }

      try {
        const todoData = await todoService.getTodoById(id);
        setTodo(todoData);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : 'Failed to load todo'
        );
      } finally {
        setLoadingTodo(false);
      }
    };

    fetchTodo();
  }, [id]);

  const handleSubmit = async (data: UpdateTodoRequest) => {
    if (!id) return;

    try {
      await updateTodo(id, data);
      navigate('/');
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  if (loadingTodo) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-3 text-gray-600">Loading todo...</span>
      </div>
    );
  }

  if (error || !todo) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-red-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error || 'Todo not found'}</p>
              </div>
              <div className="mt-4">
                <button
                  onClick={() => navigate('/')}
                  className="bg-red-100 px-3 py-2 rounded-md text-sm font-medium text-red-800 hover:bg-red-200"
                >
                  Back to Todos
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const initialData = {
    title: todo.title,
    description: todo.description || '',
    priority: todo.priority,
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Edit Todo</h2>
        <p className="text-gray-600">Update your todo details</p>
      </div>

      <div className="card">
        <TodoForm
          onSubmit={handleSubmit}
          initialData={initialData}
          isLoading={loading}
          submitText="Update Todo"
        />
      </div>
    </div>
  );
}
