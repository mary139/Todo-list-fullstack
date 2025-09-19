import { useNavigate } from 'react-router-dom';
import { TodoForm } from '../components/TodoForm';
import { useTodos } from '../hooks/useTodos';
import type { CreateTodoRequest } from '../types/todo';

export function NewTodoPage() {
  const navigate = useNavigate();
  const { createTodo, loading } = useTodos();

  const handleSubmit = async (data: CreateTodoRequest) => {
    try {
      await createTodo(data);
      navigate('/');
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create New Todo</h2>
        <p className="text-gray-600">Add a new task to your todo list</p>
      </div>

      <div className="card">
        <TodoForm
          onSubmit={handleSubmit}
          isLoading={loading}
          submitText="Create Todo"
        />
      </div>
    </div>
  );
}
