# Mini Shop — Task 3: State Management + Context (AI era)

Демо-приложение «мини-магазин»: каталог товаров, корзина с количествами и суммами,
переключатель светлой/тёмной темы. Фокус задачи — глобальное состояние (Zustand) и
понимание, **когда использовать Context, а когда — стор**.

## Стек

- **Vite + React 19 + TypeScript** (без `any` и `@ts-ignore`)
- **Zustand** — управление клиентским состоянием (каталог + корзина)
- **React Context API** — тема приложения
- **Oxlint + Oxfmt + Husky + lint-staged** — качество и форматирование кода
- **Vitest + React Testing Library** — unit-тесты
- **Playwright** — E2E-тесты

## Запуск

```bash
pnpm install
pnpm dev              # dev-сервер
pnpm build            # сборка (tsc -b && vite build)
pnpm preview          # предпросмотр собранного приложения
pnpm test             # unit-тесты
pnpm test:coverage    # unit-тесты + покрытие
pnpm e2e              # E2E (Playwright) против собранного приложения
pnpm lint             # Oxlint
pnpm format           # Oxfmt
```

## Архитектура

```
src/
  data/products.ts        # локальный каталог товаров
  types.ts                # Product, CartItem, Theme
  store/
    cartStore.ts          # Zustand: корзина (+ persist в localStorage)
    productStore.ts       # Zustand: каталог товаров
  context/
    ThemeContext.tsx      # Context API: light/dark тема
  components/
    Header.tsx, ThemeToggle.tsx
    ProductList.tsx, ProductCard.tsx
    CartFlyout.tsx        # sticky flyout: кол-во и суммы
  App.tsx                 # навигация (Каталог / О магазине)
e2e/shop.spec.ts          # Playwright-спеки
```

## Почему тема — в Context, а корзина — в сторе

**Тема (Context API).**
Тема — это кросс-каттинг UI-концерн: она нужна почти всему дереву, но меняется
крайне редко (раз в сессию). Context идеально подходит для темы/i18n: единый
провайдер, простой доступ через `useTheme()` без «пропс-дриллинга».

**Корзина и каталог (Zustand-стор).**
Корзина меняется часто (каждое добавление/изменение количества). У Context
**нет селективной подписки**: любой consumer ре-рендерится при изменении _любого_
значения в контексте. Если бы корзина лежала в Context, добавление товара
перерисовывало бы всё дерево — это плохо по производительности.

Zustand позволяет компонентам подписываться на конкретный срез через селекторы:

```ts
const count = useCartStore(selectCartCount) // ре-рендер только при смене count
const addItem = useCartStore((s) => s.addItem) // стабильная ссылка, без ре-рендера
```

Поэтому добавление товара не ре-рендерит карточки каталога (частичные обновления),
а обновляются только связанные элементы (счётчик и сумма в flyout).

**Прямой DOM** используется ровно один раз — в `ThemeContext` в `useEffect` для
проставления `document.documentElement.dataset.theme` (разрешено ТЗ).

## Персистентность

Корзина сохраняется в `localStorage` (ключ `mini-shop-cart`) через `persist`
middleware Zustand — переживает перезагрузку и переходы между разделами. Тема
также запоминается (`mini-shop-theme`).

## Тесты

- **Unit (Vitest + RTL):** стор корзины (действия, селекторы, иммутабельность,
  персист), контекст темы, список товаров и интеграционный тест `App`
  (add to cart, quantity, навигация, тема). Покрытие statements ≈ 97%.
- **E2E (Playwright):** `e2e/shop.spec.ts` — add to cart, изменение количества,
  сохранение корзины между переходами и перезагрузкой, переключение темы.
  Прогон headless против `pnpm build && pnpm preview`.
