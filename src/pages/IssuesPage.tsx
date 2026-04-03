import { useMemo, useState } from 'react';
import { IssueList } from '../components/IssueList';
import { useIssues } from '../hooks/useIssues';
import { IssueStatus } from '../lib/types';

const statusOptions: Array<IssueStatus | 'all'> = ['all', 'new', 'in_progress', 'done', 'rejected'];

const statusLabels: Record<IssueStatus | 'all', string> = {
  all: 'Все статусы',
  new: 'Новая',
  in_progress: 'В работе',
  done: 'Готово',
  rejected: 'Отклонено',
};

export function IssuesPage() {
  const { issues } = useIssues();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<IssueStatus | 'all'>('all');

  const filtered = useMemo(() => {
    return issues.filter((issue) => {
      const matchesQuery = `${issue.title} ${issue.description} ${issue.assignee}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = status === 'all' || issue.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [issues, query, status]);

  return (
    <section>
      <div className="pageHeader">
        <div>
          <h1>Задачи</h1>
          <p className="muted">Здесь я ищу, фильтрую и просматриваю задачи.</p>
        </div>
      </div>

      <div className="card filtersBar">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ищу по названию, описанию или исполнителю"
        />
        <select value={status} onChange={(e) => setStatus(e.target.value as IssueStatus | 'all')}>
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {statusLabels[option]}
            </option>
          ))}
        </select>
      </div>

      <IssueList issues={filtered} />
    </section>
  );
}
