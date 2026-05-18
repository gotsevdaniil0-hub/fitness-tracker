import { useState, useEffect } from 'react';
import { isValidPositiveNumber } from '../utils/helpers';

export default function WorkoutForm({ onSubmit, initialData = null, onCancel = null }) {
  const [formData, setFormData] = useState({
    type: initialData?.type || 'Бег',
    duration: initialData?.duration || '',
    calories: initialData?.calories || '',
    notes: initialData?.notes || ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        type: initialData.type,
        duration: initialData.duration,
        calories: initialData.calories,
        notes: initialData.notes || ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Очищаем ошибку при вводе
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!isValidPositiveNumber(formData.duration)) {
      newErrors.duration = 'Длительность должна быть положительным числом';
    }
    if (!isValidPositiveNumber(formData.calories)) {
      newErrors.calories = 'Калории должны быть положительным числом';
    }
    if (!formData.type) {
      newErrors.type = 'Выберите тип тренировки';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        duration: Number(formData.duration),
        calories: Number(formData.calories)
      });
      if (!initialData) {
        // Сброс формы только при добавлении (не редактировании)
        setFormData({ type: 'Бег', duration: '', calories: '', notes: '' });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3 style={{ marginBottom: '1rem' }}>
        {initialData ? '✏️ Редактировать тренировку' : '➕ Добавить тренировку'}
      </h3>
      
      <div className="form-group">
        <label>Тип тренировки</label>
        <select name="type" value={formData.type} onChange={handleChange}>
          <option>Бег</option>
          <option>Велосипед</option>
          <option>Плавание</option>
          <option>Силовая тренировка</option>
          <option>Йога</option>
          <option>Другое</option>
        </select>
        {errors.type && <div className="form-error">{errors.type}</div>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label>Длительность (мин)</label>
          <input 
            type="number" 
            name="duration" 
            value={formData.duration} 
            onChange={handleChange}
            min="1"
            placeholder="30"
          />
          {errors.duration && <div className="form-error">{errors.duration}</div>}
        </div>
        <div className="form-group">
          <label>Калории</label>
          <input 
            type="number" 
            name="calories" 
            value={formData.calories} 
            onChange={handleChange}
            min="1"
            placeholder="250"
          />
          {errors.calories && <div className="form-error">{errors.calories}</div>}
        </div>
      </div>

      <div className="form-group">
        <label>Заметки (необязательно)</label>
        <textarea 
          name="notes" 
          value={formData.notes} 
          onChange={handleChange}
          rows="3"
          placeholder="Как прошла тренировка?"
        />
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <button type="submit" className="btn btn-primary">
          {initialData ? '💾 Сохранить' : '➕ Добавить'}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Отмена
          </button>
        )}
      </div>
    </form>
  );
}