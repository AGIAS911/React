import { useState } from 'react';
import TodoList from '../components/TodoList';

export default function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

   const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;  

    const newTodo = {
      id: Date.now(),  
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput('');  
  };

   const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

   const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div>
      <h1>My Todo List</h1>

      <form onSubmit={addTodo} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <TodoList todos={todos} onDelete={deleteTodo} onToggle={toggleTodo} />
    </div>
  );
}