# Todo List Application

**Author:** Maryam Alishahi

A full-stack Todo List application built with Express.js backend and React frontend, featuring TypeScript throughout, Zod validation, and modern development practices.

## 🏗️ Architecture

This is a monorepo containing two main applications:

- **Backend** (`/backend`) - Express.js API with TypeScript and Zod validation
- **Frontend** (`/frontend`) - React application with Vite + TypeScript and modern UI patterns

## 🚀 Features

### Backend Features

- **Simplified Architecture**: Routes → Controllers (with integrated business logic and data access)
- **Zod Validation**: Schema-based validation with structured error responses
- **JSON File Storage**: Atomic writes with temp file replacement for data integrity
- **Full CRUD APIs**: Create, Read, Update, Delete todos
- **Input Validation**: Comprehensive validation with detailed error messages
- **Middleware**: CORS, logging, error handling, security headers
- **Code Quality**: ESLint + Prettier with VS Code integration

### Frontend Features

- **Modern React**: Functional components with hooks
- **State Management**: useReducer + Context API (no Redux)
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: React Router for navigation
- **UI/UX**: TailwindCSS with responsive design
- **API Client**: Centralized HTTP client with error handling
- **Toast Notifications**: Success/error feedback system
- **Confirmation Dialogs**: User-friendly confirmation modals
- **Code Quality**: ESLint + Prettier with VS Code integration

### Todo Model

```typescript
interface Todo {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  done: boolean;
  createdAt: string;
  updatedAt: string;
}
```

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd todo-list-monorepo
   ```

2. **Install dependencies**

   ```bash
   # Install root dependencies
   npm install

   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

## 🚀 Running the Application

### Development Mode

**Option 1: Run both backend and frontend together**

```bash
# From the root directory
npm run dev
```

**Option 2: Run backend and frontend separately**

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

### Production Mode

1. **Build both applications**

   ```bash
   npm run build
   ```

2. **Start the backend**

   ```bash
   cd backend
   npm start
   ```

3. **Serve the frontend**
   ```bash
   cd frontend
   npm run preview
   ```

## 🌐 API Endpoints

The backend runs on `http://localhost:3001` by default.

### Todo Endpoints

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get todo by ID
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

### Example API Usage

**Create a todo:**

```bash
curl -X POST http://localhost:3001/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn TypeScript",
    "description": "Complete TypeScript tutorial",
    "priority": "high",
    "dueDate": "2024-12-31T23:59:59.000Z"
  }'
```

**Get all todos:**

```bash
curl http://localhost:3001/api/todos
```

## 🔧 Development Scripts

### Root Level

- `npm run dev` - Start both backend and frontend in development mode
- `npm run build` - Build both applications
- `npm run lint` - Lint all code
- `npm run lint:fix` - Fix linting issues automatically
- `npm run format` - Format all code with Prettier
- `npm run format:check` - Check code formatting

### Backend Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Lint code
- `npm run format` - Format code with Prettier

### Frontend Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code

## 📁 Project Structure

```
todo-list-monorepo/
├── .vscode/                 # VS Code configuration
│   ├── extensions.json      # Recommended extensions
│   ├── settings.json        # Workspace settings
│   ├── launch.json          # Debug configurations
│   ├── tasks.json           # Build tasks
│   ├── snippets.json        # Code snippets
│   └── keybindings.json     # Custom keybindings
├── backend/
│   ├── src/
│   │   ├── controllers/     # HTTP request handlers with business logic
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # TypeScript interfaces
│   │   ├── routes/          # API routes
│   │   ├── schemas/         # Zod validation schemas
│   │   ├── utils/           # Utility functions
│   │   ├── configs/         # Configuration files
│   │   └── index.ts         # Application entry point
│   ├── data/                # JSON data storage
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── contexts/        # React contexts (Todo, Toast, Confirm)
│   │   ├── hooks/           # Custom hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services and client
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utility functions
│   │   └── App.tsx          # Main app component
│   └── package.json
├── .eslintrc.js             # ESLint configuration
├── .prettierrc              # Prettier configuration
├── .prettierignore          # Prettier ignore patterns
└── package.json             # Root package.json
```

## 🎨 Frontend Routes

- `/` - Home page (list all todos)
- `/new` - Create new todo
- `/edit/:id` - Edit existing todo

## 🔒 Environment Variables

### Backend

- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS (default: http://localhost:5173)

### Frontend

- `VITE_API_URL` - Backend API URL (default: http://localhost:3001/api)

## 📝 Data Storage

The backend uses JSON file storage located at `backend/data/todos.json`. The controller implements atomic writes using temporary files to ensure data integrity.

## 🎯 Key Features by File

### State Management Flow:

1. **TodoContext.tsx** → Provides global state management
2. **useTodos.ts** → Custom hook for todo operations
3. **todoService.ts** → API communication layer
4. **apiClient.ts** → Centralized HTTP client with error handling
5. **Components** → UI interaction

### Data Flow:

1. **User Action** → Component
2. **Component** → useTodos hook
3. **useTodos** → todoService
4. **todoService** → apiClient
5. **apiClient** → Backend API
6. **Backend** → TodoController
7. **Controller** → JSON file

### Validation Flow:

1. **Frontend** → Zod schemas (validation.ts)
2. **Backend** → Zod schemas (todoSchemas.ts)
3. **Controller** → Schema validation with structured errors

### Error Handling:

1. **Frontend** → Toast notifications and error states
2. **Backend** → Middleware error handling
3. **Controller** → Zod validation errors
4. **apiClient** → Centralized error normalization

## 🚀 Deployment

### Backend Deployment

1. Build the application: `npm run build`
2. Set environment variables
3. Start the server: `npm start`

### Frontend Deployment

1. Build the application: `npm run build`
2. Serve the `dist` folder with a static file server
3. Configure environment variables for production API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
