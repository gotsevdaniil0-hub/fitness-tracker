import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <NavLink to="/" className="logo">💪 FitnessTracker</NavLink>
        <nav className="nav">
          <NavLink to="/" className="nav-link" end>Главная</NavLink>
          <NavLink to="/workouts" className="nav-link">Тренировки</NavLink>
          <NavLink to="/statistics" className="nav-link">Статистика</NavLink>
          <NavLink to="/profile" className="nav-link">Профиль</NavLink>
        </nav>
      </div>
    </header>
  );
}