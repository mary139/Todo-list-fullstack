# Todo Frontend

React frontend for the Todo List application with TypeScript, Vite, and modern UI patterns.

## 🏗️ Architecture

**Modern React Architecture**:

- **Components**: Reusable UI components
- **Contexts**: Global state management (Todo, Toast, Confirm)
- **Hooks**: Custom hooks for business logic
- **Pages**: Route-based page components
- **Services**: API communication layer
- **Types**: TypeScript type definitions
- **Utils**: Utility functions and validation

## 🚀 Features

- **Modern React**: Functional components with hooks
- **State Management**: useReducer + Context API (no Redux)
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: React Router for navigation
- **UI/UX**: TailwindCSS with responsive design
- **API Client**: Centralized HTTP client with error handling
- **Toast Notifications**: Success/error feedback system
- **Confirmation Dialogs**: User-friendly confirmation modals
- **TypeScript**: Full type safety throughout

## 📁 Project Structure

```
frontend/src/
├── components/
│   ├── FilterTabs.tsx       # Todo filter navigation
│   ├── Layout.tsx           # Main layout component
│   ├── TodoForm.tsx         # Todo creation/editing form
│   ├── TodoItem.tsx         # Individual todo item
│   └── TodoList.tsx         # Todo list container
├── contexts/
│   ├── ConfirmContext.tsx   # Confirmation dialog context
│   ├── ToastContext.tsx     # Toast notification context
│   └── TodoContext.tsx      # Todo state management
├── hooks/
│   └── useTodos.ts          # Custom hook for todo operations
├── pages/
│   ├── EditTodoPage.tsx     # Edit todo page
│   ├── HomePage.tsx         # Main todos list page
│   └── NewTodoPage.tsx      # Create new todo page
├── services/
│   ├── apiClient.ts         # Centralized HTTP client
│   └── todoService.ts       # Todo API service
├── types/
│   └── todo.ts              # TypeScript type definitions
├── utils/
│   └── validation.ts        # Zod validation schemas
├── App.tsx                  # Main app component
└── main.tsx                 # Application entry point
```

## 🔧 Development

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
npm run lint:fix
```

## 🎨 UI Components

### Layout

- **Header**: Navigation with logo and new todo button
- **Main Content**: Page-specific content area
- **Responsive**: Mobile-first responsive design

### Todo Components

- **TodoList**: Container for todo items with empty state
- **TodoItem**: Individual todo with priority indicators, due dates, and actions
- **TodoForm**: Form for creating/editing todos with validation
- **FilterTabs**: Filter todos by status (All, Active, Completed)

### Interactive Features

- **Toast Notifications**: Success/error feedback
- **Confirmation Dialogs**: Delete confirmations
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages

## 🔄 State Management

### TodoContext

Global state management using useReducer:

```typescript
interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  filter: TodoFilter;
}
```

### Actions

- `SET_LOADING` - Set loading state
- `SET_ERROR` - Set error state
- `SET_TODOS` - Load todos from API
- `ADD_TODO` - Add new todo
- `UPDATE_TODO` - Update existing todo
- `DELETE_TODO` - Remove todo
- `SET_FILTER` - Change filter (all/done/not-done)

## 🌐 API Integration

### API Client

Centralized HTTP client with:

- **Error Handling**: Normalized error responses
- **Type Safety**: Generic type support
- **Interceptors**: Request/response middleware
- **Base Configuration**: Centralized API settings

### Todo Service

High-level API operations:

- `getTodos()` - Fetch all todos
- `getTodoById(id)` - Fetch single todo
- `createTodo(data)` - Create new todo
- `updateTodo(id, data)` - Update todo
- `deleteTodo(id)` - Delete todo

## 🎯 Routing

### Routes

- `/` - Home page (list all todos)
- `/new` - Create new todo
- `/edit/:id` - Edit existing todo

### Navigation

- **Programmatic**: `useNavigate` hook
- **Declarative**: `Link` components
- **Active States**: Visual indication of current route

## 📝 Form Handling

### React Hook Form

- **Validation**: Zod schema integration
- **Error Display**: Field-specific error messages
- **Performance**: Uncontrolled components for better performance
- **Accessibility**: Proper form labels and ARIA attributes

### Validation Schema

```typescript
const todoSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.string().optional(),
});
```

## 🎨 Styling

### TailwindCSS

- **Utility-First**: Rapid UI development
- **Responsive**: Mobile-first design
- **Custom Classes**: Reusable component styles
- **Dark Mode**: Ready for theme switching

### Design System

- **Colors**: Primary, secondary, success, error, warning
- **Typography**: Consistent font sizes and weights
- **Spacing**: Consistent margin and padding
- **Components**: Reusable button, input, and card styles

## 🔒 Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:3001/api)

## 🚀 Build & Deployment

### Development

```bash
npm run dev
```

Runs on http://localhost:5173 (or next available port)

### Production Build

```bash
npm run build
```

Creates optimized build in `dist/` directory

### Preview

```bash
npm run preview
```

Serves production build locally

## 🧪 TypeScript

### Configuration

- **Strict Mode**: Enabled for better type safety
- **Path Mapping**: Clean import paths
- **JSX**: React JSX support
- **Module Resolution**: Bundler mode for Vite

### Type Safety

- **API Responses**: Typed API client responses
- **Form Data**: Zod schema type inference
- **State Management**: Typed context and reducers
- **Component Props**: Interface-based prop typing

## 🎯 Key Features

### User Experience

- **Real-time Updates**: Immediate UI feedback
- **Optimistic Updates**: Fast perceived performance
- **Error Recovery**: Graceful error handling
- **Loading States**: Visual feedback during operations

### Developer Experience

- **Hot Reload**: Instant development feedback
- **Type Safety**: Compile-time error checking
- **Code Quality**: ESLint and Prettier integration
- **VS Code**: Optimized development environment
