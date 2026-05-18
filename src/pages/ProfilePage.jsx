import ProfileForm from '../components/ProfileForm';

export default function ProfilePage({ profile, onUpdate }) {
  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <h2>👤 Мой профиль</h2>
      <ProfileForm profile={profile} onSave={onUpdate} />
      
      <div className="card" style={{ marginTop: '2rem', maxWidth: '500px', margin: '2rem auto' }}>
        <h3 style={{ marginBottom: '1rem' }}>📋 Ваши данные</h3>
        <div style={{ display: 'grid', gap: '0.8rem' }}>
          <p><strong>Имя:</strong> {profile.name || '—'}</p>
          <p><strong>Возраст:</strong> {profile.age ? `${profile.age} лет` : '—'}</p>
          <p><strong>Вес:</strong> {profile.weight ? `${profile.weight} кг` : '—'}</p>
          <p><strong>Рост:</strong> {profile.height ? `${profile.height} см` : '—'}</p>
          <p><strong>Цель:</strong> {
            { lose: 'Похудение', maintain: 'Поддержание', gain: 'Набор массы' }[profile.goal] || '—'
          }</p>
        </div>
      </div>
    </div>
  );
}