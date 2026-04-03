import type { Comment } from '../types/issue';

interface CommentListProps {
  comments: Comment[];
}

export function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return <p className="muted">Пока комментариев нет.</p>;
  }

  return (
    <ul className="commentList">
      {comments.map((comment) => (
        <li key={comment.id}>
          <strong>{comment.author}</strong>
          <p>{comment.body}</p>
          <span className="muted">{new Date(comment.createdAt).toLocaleString('ru-RU')}</span>
        </li>
      ))}
    </ul>
  );
}
