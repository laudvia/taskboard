import { useMemo, useState } from 'react';
import { loadIssues, saveIssues } from '../lib/storage';
import { Issue, IssueStatus } from '../lib/types';

export function useIssues() {
  const [issues, setIssues] = useState<Issue[]>(() => loadIssues());

  const stats = useMemo(() => {
    const byStatus: Record<IssueStatus, number> = {
      new: 0,
      in_progress: 0,
      done: 0,
      rejected: 0,
    };

    issues.forEach((issue) => {
      byStatus[issue.status] += 1;
    });

    return {
      total: issues.length,
      ...byStatus,
    };
  }, [issues]);

  const createIssue = (issue: Issue) => {
    const next = [issue, ...issues];
    setIssues(next);
    saveIssues(next);
  };

  const updateIssueStatus = (id: string, status: IssueStatus) => {
    const next = issues.map((issue) =>
      issue.id === id ? { ...issue, status, updatedAt: new Date().toISOString() } : issue
    );
    setIssues(next);
    saveIssues(next);
  };

  return { issues, stats, createIssue, updateIssueStatus };
}
