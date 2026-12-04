import TodoItem from './TodoItem';

export default function TodoList({ todos, onDelete, onToggle }) {
  if (todos.length === 0) {
    return <p>No tasks yet. Add one above!</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}