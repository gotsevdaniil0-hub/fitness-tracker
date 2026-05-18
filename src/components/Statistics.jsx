import { formatDuration } from '../utils/helpers';

export default function Statistics({ workouts, profile }) {
  // Подсчёт статистики
  const totalWorkouts = workouts.length;
  const totalDuration = workouts.reduce((sum, w) => sum + (w.duration || 0), 0);
  const totalCalories = workouts.reduce((sum, w) => sum + (w.calories || 0), 0);
  const completedCount = workouts.filter(w => w.completed).length;
  const completionRate = totalWorkouts > 0 
    ? Math.round((completedCount / totalWorkouts) * 100) 
    : 0;

  // Самая популярная тренировка
  const typesCount = {};
  workouts.forEach(w => {
    typesCount[w.type] = (typesCount[w.type] || 0) + 1;
  });
  const mostPopular = Object.entries(typesCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-value">{totalWorkouts}</div>
        <div className="stat-label">Всего тренировок</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{formatDuration(totalDuration)}</div>
        <div className="stat-label">Общая длительность</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{totalCalories.toLocaleString('ru-RU')}</div>
        <div className="stat-label">Сожжено ккал</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{completionRate}%</div>
        <div className="stat-label">Выполнено</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{mostPopular}</div>
        <div className="stat-label">Любимый тип</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">
          {totalWorkouts > 0 
            ? Math.round(totalDuration / totalWorkouts) 
            : 0} мин
        </div>
        <div className="stat-label">Средняя длительность</div>
      </div>
    </div>
  );
}