import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIssues } from '../hooks/useIssues';
import { IssuePriority, IssueStatus } from '../lib/types';

export function CreateIssuePage() {
  const navigate = useNavigate();
  const { createIssue } = useIssues();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState<IssuePriority>('medium');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const createdAt = new Date().toISOString();
    const id = `IF-${Math.floor(Math.random() * 900 + 100)}`;

    createIssue({
      id,
      title,
      description,
      assignee,
      priority,
      status: 'new' as IssueStatus,
      createdAt,
      updatedAt: createdAt,
      comments: [],
    });

    navigate('/issues');
  };

  return (
    <section>
      <div className="pageHeader">
        <div>
          <h1>Новая задача</h1>
          <p className="muted">Здесь я добавляю новую задачу в список.</p>
        </div>
      </div>

      <form className="card formCard" onSubmit={handleSubmit}>
        <label>
          Название
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          Описание
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={5} required />
        </label>
        <label>
          Исполнитель
          <input value={assignee} onChange={(e) => setAssignee(e.target.value)} required />
        </label>
        <label>
          Приоритет
          <select value={priority} onChange={(e) => setPriority(e.target.value as IssuePriority)}>
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
          </select>
        </label>
        <button type="submit">Создать задачу</button>
      </form>
    </section>
  );
}
