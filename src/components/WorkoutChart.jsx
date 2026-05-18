import { groupWorkoutsByDay } from '../utils/helpers';

export default function WorkoutChart({ workouts }) {
  const chartData = groupWorkoutsByDay(workouts, 7);
  const maxCalories = Math.max(...chartData.map(d => d.calories), 100);

  if (workouts.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
        <p style={{ color: 'var(--text-secondary)' }}>
          📊 Нет данных для отображения.<br/>
          Добавьте первую тренировку!
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 style={{ marginBottom: '1.5rem' }}>📈 Калории за последнюю неделю</h3>
      <div className="chart">
        {chartData.map((day, i) => {
          const height = (day.calories / maxCalories) * 100;
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div className="chart-bar" style={{ height: `${height}%` }}>
                {day.calories > 0 && (
                  <span className="chart-value">{day.calories}</span>
                )}
              </div>
              <div className="chart-label">{day.label}</div>
            </div>
          );
        })}
      </div>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '1rem' }}>
        Высота столбца = количество сожжённых калорий
      </p>
    </div>
  );
}