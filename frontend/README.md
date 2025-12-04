# Joker Frontend

Веб-интерфейс для симулятора игры Joker, построенный на Vue 3 + Nuxt 3 с Composition API.

## Функциональность

- 📊 Форма настройки параметров симуляции
- 📈 Визуализация результатов в виде графиков
- 📋 Статистические данные по игрокам
- 🎯 Интеграция с REST API бэкенда

## Технологии

- **Vue 3** - фреймворк для пользовательского интерфейса
- **Nuxt 3** - мета-фреймворк для Vue
- **Composition API** - современный подход к написанию компонентов
- **TypeScript** - типизированный JavaScript
- **Tailwind CSS** - утилитарный CSS фреймворк
- **Chart.js** - библиотека для построения графиков

## Структура проекта

```
frontend/
├── components/          # Vue компоненты
│   ├── SimulationForm.vue      # Форма параметров
│   ├── SimulationStats.vue     # Статистика результатов
│   └── SimulationCharts.vue    # Графики и таблицы
├── composables/         # Композаблы (переиспользуемая логика)
│   └── useSimulationApi.ts     # API интеграция
├── pages/               # Страницы приложения
│   └── index.vue               # Главная страница
├── types/               # TypeScript типы
│   └── api.ts                  # Типы для API
├── assets/css/          # Стили
└── public/              # Статические файлы
```

## Запуск

```bash
# Установка зависимостей
npm install

# Режим разработки
npm run dev

# Сборка для продакшена
npm run build
```

## API интеграция

Frontend взаимодействует с бэкендом через REST API. Базовый URL настраивается в `nuxt.config.ts`:

```typescript
runtimeConfig: {
  public: {
    apiBase: process.env.API_BASE || 'http://localhost:3001'
  }
}
```