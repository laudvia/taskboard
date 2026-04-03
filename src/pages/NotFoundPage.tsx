import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="card emptyState">
      <h1>404</h1>
      <p>Я не нашёл эту страницу.</p>
      <Link to="/">Вернуться на главную</Link>
    </div>
  );
}
