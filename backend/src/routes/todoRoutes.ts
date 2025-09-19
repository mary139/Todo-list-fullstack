import { Router } from 'express';
import { TodoController } from '../controllers/TodoController';

const router = Router();
const todoController = new TodoController();

// GET /todos - Get all todos
router.get('/', todoController.getAllTodos);

// GET /todos/:id - Get todo by ID
router.get('/:id', todoController.getTodoById);

// POST /todos - Create new todo
router.post('/', todoController.createTodo);

// PUT /todos/:id - Update todo
router.put('/:id', todoController.updateTodo);

// DELETE /todos/:id - Delete todo
router.delete('/:id', todoController.deleteTodo);

export default router;


