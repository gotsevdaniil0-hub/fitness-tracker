import { formatDate, formatDuration } from '../utils/helpers';

export default function WorkoutCard({ workout, onEdit, onDelete, onToggleCompleted }) {
  return (
    <div className={`card ${workout.completed ? 'completed' : ''}`} style={{
      borderLeft: workout.completed ? '4px solid var(--success)' : '4px solid var(--accent)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <div>
          <div className="card-title">{workout.type}</div>
          <div className="card-meta">
            📅 {formatDate(workout.date)} • ⏱ {formatDuration(workout.duration)} • 🔥 {workout.calories} ккал
          </div>
          {workout.notes && (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
              "{workout.notes}"
            </p>
          )}
        </div>
        <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <input 
            type="checkbox" 
            checked={workout.completed || false}
            onChange={() => onToggleCompleted?.(workout.id)}
            style={{ width: '18px', height: '18px', accentColor: 'var(--success)' }}
          />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Готово</span>
        </label>
      </div>
      
      <div className="card-actions">
        <button className="btn btn-secondary" onClick={() => onEdit?.(workout)}>
          ✏️
        </button>
        <button className="btn btn-danger" onClick={() => onDelete?.(workout.id)}>
          🗑
        </button>
      </div>
    </div>
  );
}