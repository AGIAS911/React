import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import TodoPage from './pages/TodoPage';

export default function App() {
  return (
    <div>
      <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
        <Link to="/">Home</Link>
        <Link to="/todos">Todo List</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todos" element={<TodoPage />} />
      </Routes>
    </div>
  );
}