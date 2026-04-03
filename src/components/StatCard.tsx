interface StatCardProps {
  label: string;
  value: number;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="card statCard">
      <span className="muted">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
