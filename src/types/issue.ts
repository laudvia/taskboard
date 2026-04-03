export type IssueStatus = 'new' | 'in_progress' | 'done' | 'rejected';
export type IssuePriority = 'low' | 'medium' | 'high';

export interface Comment {
  id: string;
  author: string;
  body: string;
  createdAt: string;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  assignee: string;
  team?: string;
  createdAt: string;
  updatedAt: string;
  tags?: string[];
  comments: Comment[];
}
