import { Link, useParams } from 'react-router-dom';
import { useIssues } from '../hooks/useIssues';
import { IssueStatus } from '../lib/types';

const nextStatuses: IssueStatus[] = ['new', 'in_progress', 'done', 'rejected'];

const statusLabels: Record<IssueStatus, string> = {
  new: 'Новая',
  in_progress: 'В работе',
  done: 'Готово',
  rejected: 'Отклонено',
};

const priorityLabels = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export function IssueDetailsPage() {
  const { id } = useParams();
  const { issues, updateIssueStatus } = useIssues();
  const issue = issues.find((item) => item.id === id);

  if (!issue) {
    return (
      <div className="card emptyState">
        <h2>Я не нашёл такую задачу</h2>
        <Link to="/issues">Вернуться к списку задач</Link>
      </div>
    );
  }

  return (
    <section>
      <div className="pageHeader">
        <div>
          <h1>{issue.title}</h1>
          <p className="muted">
            {issue.id} · Я обновил запись {new Date(issue.updatedAt).toLocaleString('ru-RU')}
          </p>
        </div>
      </div>

      <div className="card detailsCard">
        <p>{issue.description}</p>
        <div className="issueMeta stacked">
          <span>Приоритет: {priorityLabels[issue.priority]}</span>
          <span>Исполнитель: {issue.assignee}</span>
          <span>Статус: {statusLabels[issue.status]}</span>
        </div>
      </div>

      <div className="card detailsCard">
        <h2>Я могу сменить статус</h2>
        <div className="statusActions">
          {nextStatuses.map((status) => (
            <button key={status} type="button" onClick={() => updateIssueStatus(issue.id, status)}>
              {statusLabels[status]}
            </button>
          ))}
        </div>
      </div>

      <div className="card detailsCard">
        <h2>Комментарии</h2>
        {issue.comments.length === 0 ? (
          <p className="muted">Пока комментариев нет.</p>
        ) : (
          <ul className="commentList">
            {issue.comments.map((comment) => (
              <li key={comment.id} className="commentItem">
                <strong>{comment.author}</strong>
                <p>{comment.text}</p>
                <span className="muted">{new Date(comment.createdAt).toLocaleString('ru-RU')}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
