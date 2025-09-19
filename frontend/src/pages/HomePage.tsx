import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FilterTabs } from '../components/FilterTabs';
import { TodoList } from '../components/TodoList';
import { useConfirm } from '../contexts/ConfirmContext';
import { useToast } from '../contexts/ToastContext';
import { useTodos } from '../hooks/useTodos';
import type { Todo } from '../types/todo';

export function HomePage() {
  const navigate = useNavigate();
  const {
    todos,
    allTodos,
    loading,
    error,
    filter,
    fetchTodos,
    updateTodo,
    deleteTodo,
    setFilter,
  } = useTodos();
  const toast = useToast();
  const confirm = useConfirm();

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleToggle = async (id: string, done: boolean) => {
    try {
      await updateTodo(id, { done });
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const ok = await confirm('Are you sure you want to delete this todo?');
      if (!ok) return;
      await deleteTodo(id);
      toast.addToast('success', 'Todo deleted');
    } catch (error) {
      console.error('Failed to delete todo:', error);
      toast.addToast('error', 'Failed to delete todo');
    }
  };

  const handleEdit = (todo: Todo) => {
    navigate(`/edit/${todo.id}`);
  };

  const counts = {
    all: allTodos.length,
    done: allTodos.filter((todo) => todo.done).length,
    notDone: allTodos.filter((todo) => !todo.done).length,
  };

  if (loading && allTodos.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-3 text-gray-600">Loading todos...</span>
      </div>
    );
  }

  if (error) {
    return (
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
            <h3 className="text-sm font-medium text-red-800">
              Error loading todos
            </h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
            <div className="mt-4">
              <button
                onClick={fetchTodos}
                className="bg-red-100 px-3 py-2 rounded-md text-sm font-medium text-red-800 hover:bg-red-200"
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Todos</h2>
          <p className="text-gray-600">Manage your tasks and stay organized</p>
        </div>
      </div>

      <FilterTabs
        currentFilter={filter}
        onFilterChange={setFilter}
        counts={counts}
      />

      <TodoList
        todos={todos}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}
