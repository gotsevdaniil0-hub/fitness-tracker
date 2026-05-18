import { useState } from 'react';
import WorkoutForm from '../components/WorkoutForm';
import WorkoutCard from '../components/WorkoutCard';
import { exportToJSON, importFromJSON } from '../utils/storage';

export default function WorkoutsPage({ 
  workouts, 
  onAdd, 
  onRemove, 
  onUpdate, 
  onToggleCompleted,
  onExport,
  onImport 
}) {
  const [filter, setFilter] = useState('all');
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [importError, setImportError] = useState(null);

  // Фильтрация
  const filteredWorkouts = workouts.filter(w => {
    if (filter === 'all') return true;
    if (filter === 'completed') return w.completed;
    if (filter === 'pending') return !w.completed;
    return w.type === filter;
  });

  // Обработчик добавления/редактирования
  const handleSubmit = (data) => {
    if (editingWorkout) {
      onUpdate(editingWorkout.id, data);
      setEditingWorkout(null);
    } else {
      onAdd(data);
    }
    setShowForm(false);
  };

  // Экспорт
  const handleExport = () => {
    exportToJSON(workouts, 'workouts.json');
  };

  // Импорт
  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await importFromJSON(file);
      if (Array.isArray(data)) {
        data.forEach(w => onAdd(w));
        setImportError(null);
      }
    } catch (err) {
      setImportError('Ошибка: неверный формат файла');
    }
    e.target.value = '';
  };

  // Получаем уникальные типы тренировок для фильтра
  const types = [...new Set(workouts.map(w => w.type))];

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <h2>🏋️ Мои тренировки</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-secondary" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Отмена' : '➕ Добавить'}
          </button>
          <button className="btn btn-secondary" onClick={handleExport} title="Экспорт в JSON">
            📤
          </button>
          <label className="btn btn-secondary" style={{ cursor: 'pointer' }} title="Импорт из JSON">
            📥
            <input 
              type="file" 
              accept=".json" 
              onChange={handleImport} 
              style={{ display: 'none' }} 
            />
          </label>
        </div>
      </div>

      {importError && (
        <div style={{ color: 'var(--danger)', background: 'rgba(239,68,68,0.1)', padding: '0.8rem', borderRadius: '8px', margin: '1rem 0' }}>
          ⚠️ {importError}
        </div>
      )}

      {showForm && (
        <div style={{ margin: '1.5rem 0' }}>
          <WorkoutForm 
            onSubmit={handleSubmit} 
            initialData={editingWorkout}
            onCancel={() => { setShowForm(false); setEditingWorkout(null); }}
          />
        </div>
      )}

      {/* Фильтры */}
      <div className="filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Все ({workouts.length})
        </button>
        <button 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          В процессе
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Выполнено
        </button>
        {types.map(type => (
          <button 
            key={type}
            className={`filter-btn ${filter === type ? 'active' : ''}`}
            onClick={() => setFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Список тренировок */}
      {filteredWorkouts.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            {workouts.length === 0 
              ? '📭 Пока нет тренировок. Добавьте первую!' 
              : '🔍 По вашему фильтру ничего не найдено'}
          </p>
        </div>
      ) : (
        <div className="grid">
          {filteredWorkouts.map(workout => (
            <WorkoutCard 
              key={workout.id}
              workout={workout}
              onEdit={(w) => { setEditingWorkout(w); setShowForm(true); }}
              onDelete={onRemove}
              onToggleCompleted={onToggleCompleted}
            />
          ))}
        </div>
      )}
    </div>
  );
}