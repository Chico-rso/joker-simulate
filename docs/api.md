# API Документация

## Обзор

REST API для симуляции игры Joker предоставляет возможность запускать симуляции карточной игры через HTTP запросы.

## Базовый URL

```
http://localhost:3001
```

## Эндпоинты

### GET /health

Проверяет работоспособность сервера.

**Ответ:**
```json
{
  "status": "ok",
  "timestamp": "2025-12-04T10:59:10.372Z"
}
```

### POST /simulate/hand

Симулирует одну раздачу карт.

**Запрос:**
```json
{
  "numCards": 3
}
```

**Параметры:**
- `numCards` (number, обязательный): количество карт на игрока (1-9)

**Ответ:**
```json
{
  "players": [
    {
      "hand": [],
      "tricksWon": 2,
      "bid": 2,
      "score": 150
    },
    // ... данные 4 игроков
  ],
  "trump": "♥"
}
```

**Поля ответа:**
- `players`: массив из 4 игроков
  - `hand`: оставшиеся карты (пустой массив после раздачи)
  - `tricksWon`: количество взятых взяток
  - `bid`: заявленная ставка
  - `score`: набранные очки
- `trump`: козырная масть или null

### POST /simulate/many

Запускает серию симуляций для получения статистики.

**Запрос:**
```json
{
  "numCards": 3,
  "iterations": 1000
}
```

**Параметры:**
- `numCards` (number, обязательный): количество карт на игрока (1-9)
- `iterations` (number, обязательный): количество симуляций (1-10000)

**Ответ:**
```json
{
  "numCards": 3,
  "iterations": 1000,
  "exactBidsPercentage": 56.47,
  "averageScores": [46.80, 49.22, 49.95, 51.06]
}
```

**Поля ответа:**
- `numCards`: количество карт в симуляции
- `iterations`: количество выполненных симуляций
- `exactBidsPercentage`: процент точных ставок
- `averageScores`: средние очки для каждого игрока

## Обработка ошибок

API возвращает структурированные ошибки:

```json
{
  "error": "ValidationError",
  "message": "numCards must be a number between 1 and 9"
}
```

**Коды ошибок:**
- `400` - ошибка валидации входных данных
- `404` - эндпоинт не найден
- `500` - внутренняя ошибка сервера

## Примеры использования

### JavaScript/TypeScript

```javascript
// Симуляция одной руки
const response = await fetch('http://localhost:3001/simulate/hand', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ numCards: 5 })
});
const result = await response.json();

// Серия симуляций
const response = await fetch('http://localhost:3001/simulate/many', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ numCards: 5, iterations: 1000 })
});
const stats = await response.json();
```

### curl

```bash
# Одна раздача
curl -X POST http://localhost:3001/simulate/hand \
  -H "Content-Type: application/json" \
  -d '{"numCards": 5}'

# Серия симуляций
curl -X POST http://localhost:3001/simulate/many \
  -H "Content-Type: application/json" \
  -d '{"numCards": 5, "iterations": 1000}'
```
