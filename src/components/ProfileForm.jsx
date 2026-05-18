import { useState, useEffect } from 'react';

export default function ProfileForm({ profile, onSave }) {
  const [formData, setFormData] = useState(profile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h3 style={{ marginBottom: '1.5rem' }}>👤 Профиль пользователя</h3>
      
      <div className="form-group">
        <label>Имя</label>
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange}
          placeholder="Ваше имя"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label>Возраст</label>
          <input 
            type="number" 
            name="age" 
            value={formData.age} 
            onChange={handleChange}
            min="1" max="120"
            placeholder="25"
          />
        </div>
        <div className="form-group">
          <label>Вес (кг)</label>
          <input 
            type="number" 
            name="weight" 
            value={formData.weight} 
            onChange={handleChange}
            min="1"
            placeholder="70"
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label>Рост (см)</label>
          <input 
            type="number" 
            name="height" 
            value={formData.height} 
            onChange={handleChange}
            min="1"
            placeholder="175"
          />
        </div>
        <div className="form-group">
          <label>Цель</label>
          <select name="goal" value={formData.goal} onChange={handleChange}>
            <option value="lose">Похудение</option>
            <option value="maintain">Поддержание</option>
            <option value="gain">Набор массы</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
        💾 Сохранить изменения
      </button>
      
      {saved && (
        <p style={{ color: 'var(--success)', textAlign: 'center', marginTop: '0.5rem' }}>
          ✓ Профиль обновлён!
        </p>
      )}
    </form>
  );
}