export default function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <li style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
    
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}