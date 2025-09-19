import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ConfirmProvider } from './contexts/ConfirmContext';
import { ToastProvider } from './contexts/ToastContext';
import { TodoProvider } from './contexts/TodoContext';
import { EditTodoPage } from './pages/EditTodoPage';
import { HomePage } from './pages/HomePage';
import { NewTodoPage } from './pages/NewTodoPage';

function App() {
  return (
    <ToastProvider>
      <ConfirmProvider>
        <TodoProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/new" element={<NewTodoPage />} />
                <Route path="/edit/:id" element={<EditTodoPage />} />
              </Routes>
            </Layout>
          </Router>
        </TodoProvider>
      </ConfirmProvider>
    </ToastProvider>
  );
}

export default App;
