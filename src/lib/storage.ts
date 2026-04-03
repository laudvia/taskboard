import { initialIssues } from '../data/issues';
import { Issue } from './types';

const STORAGE_KEY = 'issueflow.issues.ru.v2';

export function loadIssues(): Issue[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return initialIssues;

  try {
    const parsed = JSON.parse(raw) as Issue[];
    return Array.isArray(parsed) ? parsed : initialIssues;
  } catch {
    return initialIssues;
  }
}

export function saveIssues(issues: Issue[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
}
