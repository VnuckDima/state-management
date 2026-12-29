# Mini Shop — Task 3: State Management + Context (AI era)

Демо-приложение «мини-магазин»: каталог товаров, корзина с количествами и суммами,
переключатель светлой/тёмной темы. Фокус задачи — глобальное состояние (Zustand) и
понимание, **когда использовать Context, а когда — стор**.

## Стек

- **Vite + React 19 + TypeScript** (без `any` и `@ts-ignore`)
- **Zustand** — управление клиентским состоянием (каталог + корзина)
- **React Context API** — тема приложения и язык (i18n)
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

## Архитектура (Feature-Sliced Design)

Проект разбит по методологии [Feature-Sliced Design](https://feature-sliced.design/).
Слои идут сверху вниз, импорт разрешён только «вниз» (слайс верхнего слоя может
использовать слайсы нижнего), что исключает циклические зависимости. Внутри слоя —
слайсы, внутри слайса — сегменты `model` (состояние/типы) и `ui` (компоненты).

```
src/
  app/                    # инициализация: стили, корневой App
    App.tsx
    styles/ (index.css, app.css)
  pages/                  # страницы
    catalog/ui/CatalogPage.tsx
    about/ui/AboutPage.tsx
  widgets/                # крупные самостоятельные блоки UI
    header/ui/Header.tsx
    navigation/ui/{Nav,NavLink}.tsx
    product-list/ui/ProductList.tsx
    cart-flyout/ui/{CartFlyout,CartList,CartItemRow}.tsx
  features/               # действия пользователя
    add-to-cart/ui/AddToCartButton.tsx
    change-cart-quantity/ui/QuantityStepper.tsx
    remove-from-cart/ui/RemoveFromCartButton.tsx
    clear-cart/ui/ClearCartButton.tsx
    toggle-theme/{model,ui}   # ThemeProvider, useTheme, ThemeToggle
    switch-language/ui/LanguageSwitcher.tsx
  entities/               # бизнес-сущности
    product/{model,ui}    # тип, store, локализованные данные (ru/en), карточка
    cart/{model,ui}       # тип, store, селекторы, сводка корзины
  shared/                 # переиспользуемый код без бизнес-логики
    ui/ (Button, IconButton, Price, SectionTitle)
    lib/ (formatPrice)
    i18n/ (dictionaries, useI18n, LocaleProvider)
  main.tsx
  test/setup.ts
e2e/shop.spec.ts
```

Каждый слайс имеет публичный API — barrel `index.ts`. Кросс-импорты идут только
через него, по alias `@` → `src` (настроен в `vite.config.ts` и
`tsconfig.app.json`). Компоненты разбиты на мелкие: сводка корзины, строка товара,
список, степпер количества, кнопки действий — каждый со своей ответственностью.
Переиспользуемые примитивы вынесены в `shared`: кнопка [`Button`](src/shared/ui/Button.tsx),
иконочная кнопка [`IconButton`](src/shared/ui/IconButton.tsx) (степпер `+`/`−` и
удаление `✕`), цена [`Price`](src/shared/ui/Price.tsx), заголовок
[`SectionTitle`](src/shared/ui/SectionTitle.tsx) и утилита
[`formatPrice`](src/shared/lib/formatPrice.ts) — используются во всех слоях.

## Почему тема — в Context, а корзина — в сторе

**Тема (Context API).**
Тема — это кросс-каттинг UI-концерн: она нужна почти всему дереву, но меняется
крайне редко (раз в сессию). Context идеально подходит для темы/i18n: единый
провайдер, простой доступ через `useTheme()` без «пропс-дриллинга». Живёт в
[`src/features/toggle-theme`](src/features/toggle-theme).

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

**Прямой DOM** используется ровно один раз — в
[`ThemeProvider`](src/features/toggle-theme/ui/ThemeProvider.tsx) в `useEffect` для
проставления `document.documentElement.dataset.theme` (разрешено ТЗ).

## Персистентность

Корзина сохраняется в `localStorage` (ключ `mini-shop-cart`) через `persist`
middleware Zustand — переживает перезагрузку и переходы между разделами. Тема
также запоминается (`mini-shop-theme`), а язык — `mini-shop-locale`.

## Локализация (i18n)

Поддерживаются два языка — **ru** и **en**. Механизм перевода живёт в
`shared/i18n`: словари [`dictionaries.ts`](src/shared/i18n/model/dictionaries.ts),
контекст и хук [`useI18n`](src/shared/i18n/model/i18n-context.ts), провайдер
[`LocaleProvider`](src/shared/i18n/ui/LocaleProvider.tsx) и функция
[`translate`](src/shared/i18n/model/translate.ts) с подстановкой параметров
(`{count}`, `{title}`). Действие пользователя — переключатель языка
[`LanguageSwitcher`](src/features/switch-language/ui/LanguageSwitcher.tsx) в
хедере (рядом с переключателем темы).

i18n лежит в `shared`, а не в `features`, потому что переводы нужны **всем**
слоям (entities, features, widgets, pages), а импортировать из `features` вниз по
слоям нельзя. В `features` остаётся только само действие — переключение языка.
Выбранный язык хранится в `localStorage` и переживает перезагрузку.

**Контент каталога тоже локализован.** У каждого товара
([`products.ts`](src/entities/product/model/products.ts)) хранятся переводы
`title`/`description` для `ru` и `en`, а хук
[`useLocalizedProducts`](src/entities/product/model/useLocalizedProducts.ts)
выбирает нужный язык по текущей локали. Поэтому при переключении языка меняются и
название, и описание карточки, а также названия товаров в корзине. Сущность
`product` берёт локаль из `shared/i18n` — это допустимо (импорт «вниз» по слоям).

## Тесты

- **Unit (Vitest + RTL):** стор корзины (действия, селекторы, иммутабельность,
  персист), контекст темы, локализация (перевод, интерполяция, персист языка),
  список товаров и интеграционный тест `App` (add to cart, quantity, навигация,
  тема, смена языка). Покрытие statements ≈ 96%.
- **E2E (Playwright):** [`e2e/shop.spec.ts`](e2e/shop.spec.ts) — add to cart,
  изменение количества, сохранение корзины между переходами и перезагрузкой,
  переключение темы и языка. Прогон headless против `pnpm build && pnpm preview`.
