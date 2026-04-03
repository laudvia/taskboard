import { StatCard } from '../components/StatCard';
import { useIssues } from '../hooks/useIssues';

export function DashboardPage() {
  const { stats } = useIssues();

  return (
    <section>
      <div className="pageHeader">
        <div>
          <h1>Главная</h1>
          <p className="muted">Здесь я вижу общую картину по задачам и текущей нагрузке.</p>
        </div>
      </div>

      <div className="statsGrid">
        <StatCard label="Всего задач" value={stats.total} />
        <StatCard label="Новые" value={stats.new} />
        <StatCard label="В работе" value={stats.in_progress} />
        <StatCard label="Готово" value={stats.done} />
        <StatCard label="Отклонено" value={stats.rejected} />
      </div>

      <div className="card heroCard">
        <h2>Что есть в проекте</h2>
        <p>
          В этом проекте я собрал аккуратный интерфейс для работы с задачами: маршрутизацию,
          типизированные модели данных, фильтрацию, локальное сохранение, переключение темы и
          понятную структуру компонентов.
        </p>
      </div>
    </section>
  );
}
