import type { Issue, IssueStatus } from '../types/issue';

export function getIssueStats(issues: Issue[]) {
  const byStatus: Record<IssueStatus, number> = {
    new: 0,
    in_progress: 0,
    done: 0,
    rejected: 0,
  };

  for (const issue of issues) {
    byStatus[issue.status] += 1;
  }

  return {
    total: issues.length,
    ...byStatus,
  };
}
