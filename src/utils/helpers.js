// Генерация уникального ID
export const generateId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

// Форматирование даты
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
};

// Форматирование времени (минуты → "1ч 30м")
export const formatDuration = (minutes) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}ч ${m}м` : `${m}мин`;
};

// Группировка тренировок по дням для графика
export const groupWorkoutsByDay = (workouts, days = 7) => {
  const result = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const dayWorkouts = workouts.filter(w => w.date.startsWith(dateStr));
    const calories = dayWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0);
    
    result.push({
      date: dateStr,
      label: date.toLocaleDateString('ru-RU', { weekday: 'short' }),
      calories,
      count: dayWorkouts.length
    });
  }
  return result;
};

// Валидация числа
export const isValidPositiveNumber = (value) => {
  const num = Number(value);
  return !isNaN(num) && num > 0 && isFinite(num);
};