# Список чипсов (Chip List Component)

React-компонент для отображения списка чипсов в одну строку с поддержкой overflow через popup.

## Требования

- Node.js 18+
- npm / yarn / pnpm

## Установка

```bash
npm install
```

## Запуск

```bash
# Режим разработки
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр продакшен-сборки
npm run preview
```

## Структура проекта

```
src/
├── components/
│   ├── Chip/          # Переиспользуемый компонент чипса
│   │   ├── Chip.tsx
│   │   ├── Chip.module.css
│   │   └── index.ts
│   └── ChipList/      # Список чипсов с overflow и popup
│       ├── ChipList.tsx
│       ├── ChipList.module.css
│       └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Возможности

- **Одна строка**: Чипсы отображаются в одну строку на всю ширину контейнера
- **Overflow popup**: Не помещающиеся чипсы доступны через popup по клику на кнопку «⋯»
- **Адаптивность**: Автоматическая подстройка при изменении ширины экрана (ResizeObserver)
- **Выбор**: Клик по чипсу выбирает его (визуальное состояние + callback)
- **Модульность**: Компонент `Chip` можно использовать отдельно от списка
- **Переиспользование**: `ChipList` принимает `items`, `selectedId`, `onSelect`

## Использование

### ChipList

```tsx
import { ChipList } from './components/ChipList'

const items = [
  { id: '1', label: 'Чипс 1' },
  { id: '2', label: 'Чипс 2' },
  // ...
]

<ChipList
  items={items}
  selectedId={selectedId}
  onSelect={(id) => setSelectedId(id)}
/>
```

### Chip (отдельно)

```tsx
import { Chip } from './components/Chip'

<Chip
  label="Чипс 1"
  selected={false}
  onClick={() => console.log('clicked')}
/>
```

## Технологии

- React 18
- TypeScript
- Vite
- CSS Modules

Сторонние библиотеки не используются (popup реализован вручную).
