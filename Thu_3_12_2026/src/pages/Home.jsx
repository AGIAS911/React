import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>Welcome to My Todo App</h1>
      <p>Organize your daily tasks easily.</p>
      <Link to="/todos">
        <button>Go to Todo List</button>
      </Link>
    </div>
  );
}