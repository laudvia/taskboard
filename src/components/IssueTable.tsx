import { Link } from 'react-router-dom';
import type { Issue } from '../types/issue';

interface IssueTableProps {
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

export function IssueTable({ issues }: IssueTableProps) {
  return (
    <div className="card tableCard">
      <table>
        <thead>
          <tr>
            <th>Задача</th>
            <th>Статус</th>
            <th>Приоритет</th>
            <th>Исполнитель</th>
            <th>Обновлено</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((issue) => (
            <tr key={issue.id}>
              <td>
                <Link to={`/issues/${issue.id}`}>{issue.title}</Link>
              </td>
              <td>{statusLabels[issue.status]}</td>
              <td>{priorityLabels[issue.priority]}</td>
              <td>{issue.assignee}</td>
              <td>{new Date(issue.updatedAt).toLocaleString('ru-RU')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
