import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WorkoutsPage from './pages/WorkoutsPage';
import StatisticsPage from './pages/StatisticsPage';
import ProfilePage from './pages/ProfilePage';
import { loadFromStorage, saveToStorage, exportToJSON, importFromJSON } from './utils/storage';

const defaultProfile = {
  name: 'Пользователь',
  age: '',
  weight: '',
  height: '',
  goal: 'maintain'
};

function App() {
  const [workouts, setWorkouts] = useState(() => 
    loadFromStorage('fitness_workouts', [])
  );
  
  const [profile, setProfile] = useState(() => 
    loadFromStorage('fitness_profile', defaultProfile)
  );

  // Автосохранение тренировок
  useEffect(() => {
    saveToStorage('fitness_workouts', workouts);
  }, [workouts]);

  // Автосохранение профиля
  useEffect(() => {
    saveToStorage('fitness_profile', profile);
  }, [profile]);

  // Добавление тренировки
  const addWorkout = (workoutData) => {
    const newWorkout = {
      id: crypto.randomUUID(),
      ...workoutData,
      date: new Date().toISOString(),
      completed: false
    };
    setWorkouts(prev => [newWorkout, ...prev]);
  };

  // Удаление тренировки
  const removeWorkout = (id) => {
    setWorkouts(prev => prev.filter(w => w.id !== id));
  };

  // Редактирование тренировки
  const updateWorkout = (id, updates) => {
    setWorkouts(prev => prev.map(w => 
      w.id === id ? { ...w, ...updates } : w
    ));
  };

  // Переключение статуса "выполнено"
  const toggleCompleted = (id) => {
    setWorkouts(prev => prev.map(w => 
      w.id === id ? { ...w, completed: !w.completed } : w
    ));
  };

  // Обновление профиля
  const updateProfile = (newProfile) => {
    setProfile(newProfile);
  };

  // Экспорт тренировок (исправлено: без await внутри)
  const exportWorkouts = () => {
    exportToJSON(workouts, 'workouts-export.json');
  };

  // Импорт тренировок (исправлено: async функция)
  const importWorkouts = async (file) => {
    try {
      const imported = await importFromJSON(file);
      if (Array.isArray(imported)) {
        setWorkouts(prev => [...imported, ...prev]);
        return true;
      }
      return false;
    } catch (e) {
      console.error('Ошибка импорта:', e);
      return false;
    }
  };

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={
          <HomePage 
            workouts={workouts}
            onStartTraining={() => window.location.hash = '#/workouts'} 
          />} />
          <Route path="/workouts" element={
            <WorkoutsPage 
              workouts={workouts}
              onAdd={addWorkout}
              onRemove={removeWorkout}
              onUpdate={updateWorkout}
              onToggleCompleted={toggleCompleted}
              onExport={exportWorkouts}
              onImport={importWorkouts}
            />
          } />
          <Route path="/statistics" element={
            <StatisticsPage workouts={workouts} profile={profile} />
          } />
          <Route path="/profile" element={
            <ProfilePage profile={profile} onUpdate={updateProfile} />
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;