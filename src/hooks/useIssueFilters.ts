import { useMemo, useState } from 'react';
import type { Issue } from '../types/issue';

export function useIssueFilters(issues: Issue[]) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');

  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const matchesQuery =
        issue.title.toLowerCase().includes(query.toLowerCase()) ||
        issue.description.toLowerCase().includes(query.toLowerCase()) ||
        issue.assignee.toLowerCase().includes(query.toLowerCase());

      const matchesStatus = status === 'all' ? true : issue.status === status;

      return matchesQuery && matchesStatus;
    });
  }, [issues, query, status]);

  return {
    query,
    setQuery,
    status,
    setStatus,
    filteredIssues,
  };
}
