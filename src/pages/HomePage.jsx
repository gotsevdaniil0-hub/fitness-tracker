import { Link, useNavigate } from 'react-router-dom';

export default function HomePage({ workouts = [] }) {
  const navigate = useNavigate();

  // Быстрая статистика
  const totalWorkouts = workouts.length;
  const completedWorkouts = workouts.filter(w => w.completed).length;
  const totalCalories = workouts.reduce((sum, w) => sum + (w.calories || 0), 0);
  const totalDuration = workouts.reduce((sum, w) => sum + (w.duration || 0), 0);
  const completionRate = totalWorkouts > 0 
    ? Math.round((completedWorkouts / totalWorkouts) * 100) 
    : 0;

  return (
    <>
      {/* Hero секция */}
      <section className="hero">
        <div className="container">
          <h1>💪 Добро пожаловать в Фитнес-трекер!</h1>
          <p>Отслеживайте тренировки, достигайте целей, становитесь лучше каждый день</p>
          
          {/* ИСПРАВЛЕННАЯ КНОПКА */}
          <button 
            className="btn btn-primary" 
            onClick={() => navigate('/workouts')}
            style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}
          >
            🚀 Начать тренировку
          </button>
        </div>
      </section>

      {/* Быстрая статистика (карточки) */}
      <section className="container" style={{ padding: '3rem 1.5rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>📊 Ваш прогресс</h2>
        
        <div className="stats-grid">
          <div className="stat-card">
            <Link to="/workouts" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="stat-value" style={{ color: 'var(--accent)' }}>{totalWorkouts}</div>
              <div className="stat-label">Всего тренировок</div>
            </Link>
          </div>
          
          <div className="stat-card">
            <Link to="/statistics" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="stat-value" style={{ color: 'var(--success)' }}>{completionRate}%</div>
              <div className="stat-label">Выполнено</div>
            </Link>
          </div>
          
          <div className="stat-card">
            <Link to="/statistics" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="stat-value" style={{ color: 'var(--warning)' }}>{totalCalories.toLocaleString('ru-RU')}</div>
              <div className="stat-label">Сожжено ккал</div>
            </Link>
          </div>
          
          <div className="stat-card">
            <Link to="/statistics" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="stat-value" style={{ color: '#00cec9' }}>
                {Math.floor(totalDuration / 60)}ч {totalDuration % 60}м
              </div>
              <div className="stat-label">Всего времени</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Быстрые действия */}
      <section className="container" style={{ padding: '0 1.5rem 3rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>⚡ Быстрые действия</h2>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
          <Link to="/workouts" className="card" style={{ textDecoration: 'none', color: 'inherit', transition: 'all 0.3s' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏋️</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Добавить тренировку</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Запишите новую тренировку с деталями
            </p>
          </Link>

          <Link to="/statistics" className="card" style={{ textDecoration: 'none', color: 'inherit', transition: 'all 0.3s' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📈</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Посмотреть статистику</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Графики и анализ вашего прогресса
            </p>
          </Link>

          <Link to="/profile" className="card" style={{ textDecoration: 'none', color: 'inherit', transition: 'all 0.3s' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👤</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Настроить профиль</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Обновите данные и поставьте цели
            </p>
          </Link>
        </div>
      </section>

      {/* Мотивационный блок */}
      {totalWorkouts === 0 && (
        <section className="container" style={{ padding: '0 1.5rem 3rem' }}>
          <div className="card" style={{ 
            background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(99,102,241,0.1))',
            border: '2px dashed var(--accent)',
            textAlign: 'center',
            padding: '2rem'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
            <h3 style={{ marginBottom: '0.5rem' }}>Начните своё фитнес-путешествие!</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Ваша первая тренировка ждёт записи. Не откладывайте на потом!
            </p>
            <button className="btn btn-primary" onClick={() => navigate('/workouts')}>
              ➕ Добавить первую тренировку
            </button>
          </div>
        </section>
      )}

      {/* Достижения */}
      {totalWorkouts > 0 && (
        <section className="container" style={{ padding: '0 1.5rem 3rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>🏆 Ваши достижения</h2>
          
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {totalWorkouts >= 1 && (
              <div className="card" style={{ textAlign: 'center', border: '2px solid var(--success)' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🌟</div>
                <strong>Первый шаг</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Записана первая тренировка</p>
              </div>
            )}
            {totalWorkouts >= 5 && (
              <div className="card" style={{ textAlign: 'center', border: '2px solid var(--warning)' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔥</div>
                <strong>Втянулся</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>5 тренировок выполнено</p>
              </div>
            )}
            {totalWorkouts >= 10 && (
              <div className="card" style={{ textAlign: 'center', border: '2px solid var(--accent)' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>💪</div>
                <strong>Настоящий атлет</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>10 тренировок выполнено</p>
              </div>
            )}
            {completionRate === 100 && totalWorkouts > 0 && (
              <div className="card" style={{ textAlign: 'center', border: '2px solid #00cec9' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>⭐</div>
                <strong>Идеально!</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Все тренировки выполнены</p>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}