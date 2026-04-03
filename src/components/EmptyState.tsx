interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="card empty-state">
      <h3>{title}</h3>
      <p className="muted">{description}</p>
    </div>
  );
}
