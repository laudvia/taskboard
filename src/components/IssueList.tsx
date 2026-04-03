import { Link } from 'react-router-dom';
import { Issue } from '../lib/types';

interface IssueListProps {
  issues: Issue[];
}

const statusLabels = {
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

export function IssueList({ issues }: IssueListProps) {
  if (issues.length === 0) {
    return (
      <div className="card emptyState">
        <h3>Я ничего не нашёл</h3>
        <p>Я могу изменить фильтры или добавить новую задачу.</p>
      </div>
    );
  }

  return (
    <div className="issueGrid">
      {issues.map((issue) => (
        <Link key={issue.id} to={`/issues/${issue.id}`} className="card issueCard">
          <div className="issueHeader">
            <strong className="issueTitle">{issue.title}</strong>
            <span className={`badge status-${issue.status}`}>{statusLabels[issue.status]}</span>
          </div>
          <p className="issueDescription">{issue.description}</p>
          <div className="issueMeta">
            <span>Приоритет: {priorityLabels[issue.priority]}</span>
            <span>Исполнитель: {issue.assignee}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
