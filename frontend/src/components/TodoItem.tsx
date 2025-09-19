import { clsx } from 'clsx';
import { AlertCircle, Calendar, Check, Edit, Trash2 } from 'lucide-react';
import type { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, done: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (todo: Todo) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const priorityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
  };

  const priorityIcons = {
    low: '🟢',
    medium: '🟡',
    high: '🔴',
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isOverdue =
    todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.done;

  return (
    <div
      className={clsx(
        'card transition-all duration-200 hover:shadow-md',
        todo.done && 'opacity-75 bg-gray-50'
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(todo.id, !todo.done)}
          className={clsx(
            'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors',
            todo.done
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-green-500'
          )}
        >
          {todo.done && <Check className="w-4 h-4" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={clsx(
                'font-medium text-gray-900',
                todo.done && 'line-through text-gray-500'
              )}
            >
              {todo.title}
            </h3>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span
                className={clsx(
                  'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
                  priorityColors[todo.priority]
                )}
              >
                <span>{priorityIcons[todo.priority]}</span>
                {todo.priority}
              </span>
            </div>
          </div>

          {todo.description && (
            <p
              className={clsx(
                'mt-1 text-sm text-gray-600',
                todo.done && 'line-through'
              )}
            >
              {todo.description}
            </p>
          )}

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-4 text-sm text-gray-500">
              {todo.dueDate && (
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span
                    className={clsx(isOverdue && 'text-red-600 font-medium')}
                  >
                    {formatDate(todo.dueDate)}
                  </span>
                  {isOverdue && (
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
              )}
              <span>
                Created {new Date(todo.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onEdit(todo)}
                className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                title="Edit todo"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                title="Delete todo"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
