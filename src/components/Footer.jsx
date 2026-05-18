export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} FitnessTracker. Все права защищены.</p>
        <div className="social-links">
          <a href="#" className="social-link">Telegram</a>
          <a href="#" className="social-link">VK</a>
          <a href="#" className="social-link">GitHub</a>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Создано с ❤️ для здорового образа жизни
        </p>
      </div>
    </footer>
  );
}