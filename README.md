# SWAPI Redux App

Додаток для роботи з SWAPI (Star Wars API) з використанням Redux Toolkit та Redux Thunk, включаючи функціональність TODO списку.

## Функціональність

### SWAPI Секція
- Отримання даних з SWAPI API (персонажі, планети, фільми)
- Використання Redux Thunk для асинхронних запитів
- Пагінація для персонажів та планет
- Відображення в картках з детальною інформацією
- Обробка станів завантаження та помилок

### TODO Секція
- Додавання нових завдань
- Позначення завдань як виконаних
- Редагування існуючих завдань
- Видалення завдань
- Статистика виконаних завдань
- Кнопка очищення всіх TODO в футері

## Технології

- **React 18** - UI бібліотека
- **Redux Toolkit** - управління станом
- **Redux Thunk** - асинхронні дії
- **Axios** - HTTP клієнт для API запитів
- **CSS3** - стилізація з градієнтами та анімаціями

## Встановлення та запуск

1. Встановіть залежності:
```bash
npm install
```

2. Запустіть додаток:
```bash
npm start
```

3. Відкрийте браузер та перейдіть на `http://localhost:3000`

## Структура проекту

```
src/
├── components/          # React компоненти
│   ├── Header.js       # Навігація між секціями
│   ├── Footer.js       # Футер з кнопкою очищення TODO
│   ├── SwapiSection.js # Секція SWAPI даних
│   ├── TodoSection.js  # Секція TODO списку
│   └── *.css           # Стилі компонентів
├── store/              # Redux store
│   ├── index.js        # Конфігурація store
│   ├── swapiSlice.js   # Slice для SWAPI
│   └── todoSlice.js    # Slice для TODO
├── App.js              # Головний компонент
├── index.js            # Точка входу
└── App.css             # Глобальні стилі
```

## Redux Thunk Використання

Додаток демонструє використання Redux Thunk для асинхронних операцій:

```javascript
// Приклад async thunk для отримання персонажів
export const fetchCharacters = createAsyncThunk(
  'swapi/fetchCharacters',
  async (page = 1) => {
    const response = await axios.get(`https://swapi.dev/api/people/?page=${page}`);
    return response.data;
  }
);
```

## Особливості

- **Responsive Design** - адаптивний дизайн для мобільних пристроїв
- **Сучасний UI** - градієнти, тіні, анімації
- **Обробка помилок** - відображення помилок API
- **Стани завантаження** - індикатори завантаження
- **Підтвердження дій** - підтвердження очищення TODO
- **Локалізація** - українська мова інтерфейсу

## API Endpoints

Додаток використовує наступні SWAPI endpoints:
- `https://swapi.dev/api/people/` - персонажі
- `https://swapi.dev/api/planets/` - планети  
- `https://swapi.dev/api/films/` - фільми
