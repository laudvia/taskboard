export type IssueStatus = 'new' | 'in_progress' | 'done' | 'rejected';
export type IssuePriority = 'low' | 'medium' | 'high';

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  assignee: string;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
}
