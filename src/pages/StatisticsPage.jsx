import Statistics from '../components/Statistics';
import WorkoutChart from '../components/WorkoutChart';

export default function StatisticsPage({ workouts, profile }) {
  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <h2>📊 Статистика</h2>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <p style={{ color: 'var(--text-secondary)' }}>
          Привет, <strong>{profile.name}</strong>! Вот ваша статистика:
        </p>
      </div>

      <Statistics workouts={workouts} profile={profile} />
      
      <div style={{ marginTop: '2rem' }}>
        <WorkoutChart workouts={workouts} />
      </div>

      {/* Круговая диаграмма выполненных/невыполненных (бонус) */}
      {workouts.length > 0 && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>🎯 Выполнение целей</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            {/* Простая круговая диаграмма на CSS */}
            <div style={{ 
              width: '120px', height: '120px', 
              borderRadius: '50%',
              background: `conic-gradient(
                var(--success) 0% ${workouts.filter(w => w.completed).length / workouts.length * 100}%, 
                var(--border) ${workouts.filter(w => w.completed).length / workouts.length * 100}% 100%
              )`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative'
            }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: 'var(--bg-card)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column'
              }}>
                <span style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                  {Math.round(workouts.filter(w => w.completed).length / workouts.length * 100)}%
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>выполнено</span>
              </div>
            </div>
            <div>
              <p><span style={{ color: 'var(--success)' }}>●</span> Выполнено: {workouts.filter(w => w.completed).length}</p>
              <p><span style={{ color: 'var(--border)' }}>●</span> В процессе: {workouts.filter(w => !w.completed).length}</p>
              <p><strong>Всего:</strong> {workouts.length} тренировок</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}