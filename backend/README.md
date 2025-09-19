# Todo Backend

Express.js backend for the Todo List application with TypeScript and Zod validation.

## 🏗️ Architecture

**Simplified Architecture**: Routes → Controllers (with integrated business logic and data access)

- **Controllers**: Handle HTTP requests, business logic, and data operations
- **Routes**: Define API endpoints and route handlers
- **Middleware**: Error handling, logging, CORS, and security
- **Schemas**: Zod validation schemas for request validation
- **Models**: TypeScript interfaces for data structures
- **Utils**: Utility functions (UUID generation)

## 🚀 Features

- **Zod Validation**: Schema-based validation with structured error responses
- **JSON File Storage**: Atomic writes with temp file replacement
- **Full CRUD APIs**: Create, Read, Update, Delete todos
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Security**: Helmet for security headers, CORS configuration
- **Logging**: Morgan HTTP logging and custom request logging
- **TypeScript**: Full type safety throughout the application

## 📁 Project Structure

```
backend/src/
├── controllers/
│   └── TodoController.ts    # HTTP handlers with business logic and data access
├── middleware/
│   ├── errorHandler.ts      # Centralized error handling
│   └── logger.ts           # Request logging middleware
├── models/
│   └── Todo.ts             # TypeScript interfaces
├── routes/
│   ├── index.ts            # Main router configuration
│   └── todoRoutes.ts       # Todo-specific routes
├── schemas/
│   └── todoSchemas.ts      # Zod validation schemas
├── utils/
│   └── uuid.ts             # UUID generation utility
├── configs/
│   └── helmet-config.ts    # Security configuration
└── index.ts                # Application entry point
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

### Production Server

```bash
npm start
```

### Linting

```bash
npm run lint
npm run lint:fix
```

### Formatting

```bash
npm run format
```

## 🌐 API Endpoints

### Base URL

`http://localhost:3001/api`

### Todo Endpoints

#### Get All Todos

```http
GET /todos
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Todo title",
      "description": "Todo description",
      "priority": "high",
      "dueDate": "2024-12-31T23:59:59.000Z",
      "done": false,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 1
}
```

#### Get Todo by ID

```http
GET /todos/:id
```

#### Create Todo

```http
POST /todos
Content-Type: application/json

{
  "title": "Todo title",
  "description": "Todo description",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59.000Z"
}
```

#### Update Todo

```http
PUT /todos/:id
Content-Type: application/json

{
  "title": "Updated title",
  "done": true
}
```

#### Delete Todo

```http
DELETE /todos/:id
```

## 🔍 Validation

### Create Todo Schema

```typescript
{
  title: string (required, 1-200 characters)
  description: string (optional, max 1000 characters)
  priority: "low" | "medium" | "high" (required)
  dueDate: string (optional, ISO date string)
}
```

### Update Todo Schema

```typescript
{
  title: string (optional, 1-200 characters)
  description: string (optional, max 1000 characters)
  priority: "low" | "medium" | "high" (optional)
  dueDate: string (optional, ISO date string)
  done: boolean (optional)
}
```

### Validation Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "title",
      "message": "Title is required"
    }
  ]
}
```

## 📝 Data Storage

- **Location**: `data/todos.json`
- **Format**: JSON array of todo objects
- **Atomic Writes**: Uses temporary files to ensure data integrity
- **Auto-creation**: Data directory and file are created automatically

## 🔒 Security

- **Helmet**: Security headers configuration
- **CORS**: Configurable cross-origin resource sharing
- **Input Validation**: Zod schema validation for all inputs
- **Error Handling**: No sensitive information in error responses

## 🚀 Environment Variables

- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS (default: http://localhost:5173)

## 🐛 Error Handling

The application includes comprehensive error handling:

- **Validation Errors**: 400 status with detailed field errors
- **Not Found**: 404 status for missing resources
- **Server Errors**: 500 status with generic error messages
- **Logging**: All errors are logged with request context

## 📊 Logging

- **HTTP Requests**: Morgan combined format logging
- **Request Timing**: Custom middleware for request duration
- **Error Logging**: Detailed error information with stack traces
- **Console Output**: Structured logging to console
