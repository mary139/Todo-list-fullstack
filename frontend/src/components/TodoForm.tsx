import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { CreateTodoRequest } from '../types/todo';
import type { TodoFormData } from '../utils/validation';
import { todoSchema } from '../utils/validation';

interface TodoFormProps {
  onSubmit: (data: CreateTodoRequest) => Promise<void>;
  initialData?: Partial<TodoFormData>;
  isLoading?: boolean;
  submitText?: string;
}

export function TodoForm({
  onSubmit,
  initialData,
  isLoading = false,
  submitText = 'Create Todo',
}: TodoFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TodoFormData>({
    resolver: zodResolver(todoSchema),
    defaultValues: initialData,
  });

  const handleFormSubmit = async (data: TodoFormData) => {
    try {
      await onSubmit(data);
      reset();
    } catch (error) {
      // Forward error info to console for debugging; parent handles user-facing error state
      console.error('TodoForm submit error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Title *
        </label>
        <input
          {...register('title')}
          type="text"
          id="title"
          className="input"
          placeholder="Enter todo title"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Description
        </label>
        <textarea
          {...register('description')}
          id="description"
          rows={3}
          className="input"
          placeholder="Enter todo description (optional)"
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="priority"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Priority *
        </label>
        <select {...register('priority')} id="priority" className="input">
          <option value="">Select priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        {errors.priority && (
          <p className="mt-1 text-sm text-red-600">{errors.priority.message}</p>
        )}
      </div>

      {/* dueDate removed from front-end form per request */}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isLoading}
          className="btn btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Saving...' : submitText}
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="btn btn-secondary"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
