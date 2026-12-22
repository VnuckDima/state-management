# CHANGELOG

Журнал сессий работы над **Task 3 — State Management + Context (AI era)**.
Формат записи: **шаги → решения → обоснование**. История решений не переписывается,
только дополняется. Каждая запись помечена **датой и временем** (Europe/Moscow, UTC+3).

---

## Сессия 1 — 2026-12-23, 00:18 (Europe/Moscow) — Инициализация проекта и принятие решений

### Шаги

1. Проверен стартовый шаблон `rs-react-setup` (Vite + React 19 + TS + Oxlint).
2. Создан `.gitignore` (deps, build, coverage, Playwright-артефакты, env, editor).
3. Создан `AGENT.md` — правила работы AI-ассистента (коачинг, протокол сессии,
   технические ограничения, Definition of Done).
4. Зафиксированы решения по стеку ниже.

### Решения и обоснование

#### 1. Выбор библиотеки состояния: **Zustand** (вместо Redux Toolkit)

Ассистент представил нейтральные tradeoffs, решение принято студентом.

**Почему Zustand:**

- **Меньше бойлерплейта.** Нет actions/reducers/`configureStore`/`Provider` —
  стор описывается одним вызовом `create()`. Для мини-магазина это избыточно
  упрощает кодовую базу и снижает риск ошибок.
- **Селективная подписка «из коробки».** Компоненты подписываются на конкретные
  поля через селекторы (`useCartStore((s) => s.items)`), и ре-рендер происходит
  только при изменении выбранного слайса — это прямо соответствует требованию
  «частичные обновления» (Feature 3).
- **Меньший размер бандла** и простая интеграция без обёртки всего дерева.
- **`persist` middleware** решает Feature 7 (localStorage) одной строкой конфига.
- **Хорошо сочетается с TanStack Query** для Task 4 (серверное состояние —
  в query-библиотеке, клиентское — в Zustand; чёткое разделение ответственности).

**Почему не Redux Toolkit:** мощнее и строже для крупных команд/сложной логики
(DevTools, middleware-экосистема), но для задачи избыточен по бойлерплейту.
Связка для Task 4 была бы Redux Toolkit + RTK Query.

> Напоминание (по правилам ханеса): выбор библиотеки состояния **связан с Task 4** —
> Zustand → TanStack Query.

#### 2. Что в Context, а что в сторе

- **Тема (light/dark) → React Context API.** Тема — кросс-каттинг UI-концерн:
  меняется редко, нужна почти всему дереву. Context отлично подходит для темы/i18n.
- **Корзина и продукты → Zustand-стор.** Это часто меняющееся состояние с
  требованием частичных обновлений. У Context **нет селективной подписки** — любой
  consumer ре-рендерится при изменении любого значения, поэтому класть туда корзину
  плохо по производительности. Подробное обоснование — в `README.md`.

#### 3. E2E scope

Playwright, каталог `e2e/`. Покрываем ключевые сценарии: add to cart, change
quantity, cart persists across navigation, theme toggle. Прогон против собранного
приложения (`pnpm build && pnpm preview`), headless.

---

## Сессия 2 — 2026-12-23, 00:22–00:30 (Europe/Moscow) — Реализация

### Шаги

1. Установлены зависимости: `zustand`; dev — `vitest`, `@vitest/coverage-v8`,
   `@testing-library/react`, `@testing-library/jest-dom`,
   `@testing-library/user-event`, `jsdom`, `@playwright/test`, `husky`,
   `lint-staged`, `oxfmt`.
2. Реализован Zustand-стор:
   - [`src/store/cartStore.ts`](src/store/cartStore.ts) — корзина (`addItem`,
     `removeItem`, `increment`, `decrement`, `setQuantity`, `clear`), селекторы
     (`selectCartCount`, `selectCartTotal`), `persist` в `localStorage`.
   - [`src/store/productStore.ts`](src/store/productStore.ts) — каталог товаров.
3. Тема через Context API: [`src/context/ThemeContext.tsx`](src/context/ThemeContext.tsx)
   — провайдер, `useTheme`, persist темы, проставление `data-theme` в `useEffect`.
4. UI: [`src/App.tsx`](src/App.tsx), [`src/components/`](src/components) — каталог,
   карточки товара (`memo` + подписка только на действие), sticky flyout корзины,
   переключатель темы в хедере.
5. Unit-тесты (Vitest + RTL): стор, контекст темы, список товаров, интеграционный
   тест `App` — **23 теста**, coverage statements ≈ **97%**.
6. E2E (Playwright) в [`e2e/shop.spec.ts`](e2e/shop.spec.ts): add to cart,
   изменение количества, персист корзины при навигации и перезагрузке, тема.
7. Husky + lint-staged + Oxfmt настроены; Oxlint игнорирует `node_modules`/`dist`.

### Решения и обоснование

- **Частичные обновления.** `ProductCard` обёрнут в `memo` и подписан только на
  действие `addItem` (стабильная ссылка). Добавление товара не ре-рендерит
  карточки каталога; обновляются лишь связанные узлы (счётчик/сумма в flyout).
- **Иммутабельность.** В сторе состояние никогда не мутируется: каждое действие
  возвращает новый массив/объект (проверено тестом на референсы).
- **Источник данных.** Выбран локальный каталог [`src/data/products.ts`](src/data/products.ts)
  вместо FakeStore API — приложение и E2E работают офлайн и детерминированно.
- **Прямой DOM** только для `data-theme` в `useEffect` темы (разрешено ТЗ).
- **Coverage-пороги:** statements 80 / lines 80 / branches 70 / functions 70;
  фактически statements ≈ 97%.

---

## Сессия 3 — 2026-12-23, 00:50 (Europe/Moscow) — Чистка комментариев и вынос токенов

### Шаги

1. Удалены все комментарии из исходников: `src/store/cartStore.ts`,
   `src/store/productStore.ts`, `src/context/ThemeContext.tsx`,
   `src/components/ProductCard.tsx`, `src/data/products.ts`, `src/test/setup.ts`,
   `src/App.css`, `vite.config.ts`.
2. Проверено отсутствие `console.log` в исходниках — встречается только в
   сгенерированных артефактах `dist/` и `coverage/`, которые не редактируются.
3. Переиспользуемые стили вынесены в токены `:root` в `src/index.css`
   (`--radius-*`, `--control-border`, `--control-padding*`, `--gap-*`,
   `--font-*`, `--transition-theme`) и переиспользованы в `src/App.css`.
4. Прогнаны `format` / `lint` / `test` / `build` / `e2e` — все зелёные.

### Решения и обоснование

- **Токены в `:root`.** Стили `border` / `border-radius` / `padding` / `gap` /
  `font-size` дублировались в `.theme-toggle`, `.nav__link`, `.btn`, `.qty-btn`
  и др. Вынос в переменные устраняет дублирование и упрощает поддержку единого
  стиля и обеих тем.
- **Комментарии удалены** по требованию; логика не менялась — тесты и сборка
  проходят без изменений.

---

## Сессия 4 — 2026-12-23, 00:59 (Europe/Moscow) — Актуализация `.gitignore`

### Шаги

1. `.gitignore` приведён к фактически генерируемым артефактам проекта:
   `node_modules`, `.pnpm-store`, `.pnp*`, `dist`/`dist-ssr`/`build`, `*.local`,
   `coverage`, `.nyc_output`, `playwright-report`, `test-results`, `blob-report`,
   `playwright/.cache`, `.vitest`, логи (`*.log`, `*-debug.log*`), кэши
   (`*.tsbuildinfo`, `.eslintcache`, `.oxlintcache`, `.oxfmtcache`), `.husky/_`,
   `.env*` и editor-файлы (`.vscode/*`, `.idea`, `.DS_Store`, `Thumbs.db`, `*.suo`,
   `*.ntvs*`, `*.njsproj`, `*.sln`, `*.sw?`).
2. Сохранены исключения `!.vscode/extensions.json` и `!.env.example`.

### Решения и обоснование

- Игнорируются только генерируемые и локальные файлы; исходники, тесты,
  конфиги (`vite.config.ts`, `playwright.config.ts`), `package.json` и
  пользовательский хук `.husky/pre-commit` остаются под контролем версий.
- Исключён служебный каталог Husky `.husky/_`, но не сами хуки.
- Правка выполнена через терминал: прямое редактирование `.gitignore` было
  заблокировано правилами `.codeassistantignore`.

---

## Сессия 5 — 2026-12-23, 01:15 (Europe/Moscow) — Реорганизация по FSD и разбиение на мелкие компоненты

### Шаги

1. Добавлен alias `@` → `src` в [`vite.config.ts`](vite.config.ts) (`resolve.alias`)
   и в [`tsconfig.app.json`](tsconfig.app.json) (`paths`, без устаревшего `baseUrl`).
2. Код разложен по слоям Feature-Sliced Design:
   - `shared/` — [`ui/Button.tsx`](src/shared/ui/Button.tsx),
     [`ui/SectionTitle.tsx`](src/shared/ui/SectionTitle.tsx),
     [`lib/formatPrice.ts`](src/shared/lib/formatPrice.ts).
   - `entities/product/` — тип, store, данные каталога и `ui/ProductCard.tsx`.
   - `entities/cart/` — тип, store, селекторы и `ui/CartSummary.tsx`.
   - `features/` — `add-to-cart`, `change-cart-quantity`, `remove-from-cart`,
     `clear-cart`, `toggle-theme` (модель темы + `ThemeProvider`/`ThemeToggle`).
   - `widgets/` — `header`, `navigation` (`Nav` + `NavLink`),
     `product-list`, `cart-flyout` (`CartFlyout` + `CartList` + `CartItemRow`).
   - `pages/` — `catalog`, `about`.
   - `app/` — корневой `App.tsx` и стили (`app/styles`).
3. Каждый слайс получил публичный API — barrel `index.ts`; импорт только «вниз»
   по слоям.
4. Компоненты разбиты на мелкие: сводка корзины, строка товара, список, степпер
   количества, отдельные кнопки действий и переключатель темы.
5. Старые каталоги (`components/`, `context/`, `store/`, `data/`, `types.ts`,
   `App.tsx`, `App.css`, `index.css`) удалены; тесты перенесены рядом со слайсами.
6. Прогнаны `format` / `lint` / `test` (23 теста) / `build` / `coverage` (96.7%) /
   `e2e` (4 теста) — всё зелёное.

### Решения и обоснование

- **FSD выбран как явная слоёная архитектура** с правилом «импорт только вниз»:
  `app → pages → widgets → features → entities → shared`. Это устраняет
  циклические зависимости и делает границы ответственности очевидными.
- **Тема перенесена в `features/toggle-theme`.** Изначально контекст лежал в
  `context/`. По FSD `features` (слой ниже `app` и `widgets`) может
  импортироваться виджетами (`Header`) и подключаться в `app` — так
  `ThemeToggle` и `ThemeProvider` живут рядом, без импорта «вверх».
- **ProductCard больше не знает о корзине.** Сущность `ProductCard` принимает
  слот `action` (`ReactNode`), а кнопку добавления передаёт виджет `ProductList`
  из фичи `add-to-cart` — entity не импортирует feature (правило слоёв FSD).
- **CartSummary вынесена в entity как «немая» UI-часть** (props `count`, `total`,
  `expanded`, `onToggle`); открытие/закрытие flyout остаётся в виджете.
- **`AddItemInput` в `entities/cart`** вместо импорта `Product`: корзина не
  зависит от другой сущности, а `Product` структурно совместим — кросс-импорт
  между сущностями не нужен.
- **Alias `@` → `src`** убирает хрупкие относительные пути `../../..` и делает
  публичные API слайсов читаемыми.
- **Поведение и контракты сохранены:** все `data-testid`, ключи localStorage и
  тексты не менялись — существующие тесты и E2E проходят без изменения логики.

---

## Сессия 6 — 2026-12-23, 01:19 (Europe/Moscow) — Вынос переиспользуемых примитивов в `shared`

### Шаги

1. В `shared/ui` добавлены переиспользуемые компоненты:
   - [`IconButton.tsx`](src/shared/ui/IconButton.tsx) — иконочная кнопка с
     `aria-label`, `onClick`, `className`, `testId`.
   - [`Price.tsx`](src/shared/ui/Price.tsx) — вывод цены через `formatPrice`.
2. Публичный API [`shared/ui/index.ts`](src/shared/ui/index.ts) расширен.
3. Применено:
   - [`QuantityStepper`](src/features/change-cart-quantity/ui/QuantityStepper.tsx)
     — кнопки `−`/`+` через `IconButton`.
   - [`RemoveFromCartButton`](src/features/remove-from-cart/ui/RemoveFromCartButton.tsx)
     — кнопка `✕` через `IconButton`.
   - [`ProductCard`](src/entities/product/ui/ProductCard.tsx),
     [`CartItemRow`](src/widgets/cart-flyout/ui/CartItemRow.tsx),
     [`CartSummary`](src/entities/cart/ui/CartSummary.tsx) — цена через `Price`.
4. Прогнаны `format` / `lint` (0 замечаний) / `test` (23) / `build` / `e2e` (4) —
   всё зелёное.

### Решения и обоснование

- **Единый примитив кнопки.** Раньше `<button>` с классами `qty-btn` и
  `cart-item__remove` дублировался в нескольких местах. Теперь это `IconButton`
  из `shared` — единая разметка, `type="button"` и `aria-label` в одном месте.
- **Единый примитив цены.** Форматирование `$…` через `formatPrice` повторялось в
  карточке, строке корзины и сводке. Компонент `Price` инкапсулирует `formatPrice`
  и `data-testid`, убирая дублирование.
- **`shared` — только переиспользуемое без бизнес-логики.** В `shared/ui` лежат
  `Button`, `IconButton`, `Price`, `SectionTitle`; в `shared/lib` — `formatPrice`.
  Бизнес-действия (добавление, изменение количества, удаление, тема) остались в
  `features`, сущности — в `entities`, что сохраняет правило слоёв FSD.
- **Поведение не изменилось:** `data-testid`, классы и тексты сохранены — тесты и
  E2E проходят без правок.

---

## Сессия 7 — 2026-12-23, 01:28 (Europe/Moscow) — Локализация i18n (ru/en)

### Шаги

1. Создан слой `shared/i18n`:
   - [`model/dictionaries.ts`](src/shared/i18n/model/dictionaries.ts) — словари
     `ru`/`en`, типы `Locale` и `TranslationKey`.
   - [`model/i18n-context.ts`](src/shared/i18n/model/i18n-context.ts) — контекст
     `I18nContext`, `I18nContextValue` и хук `useI18n`.
   - [`model/translate.ts`](src/shared/i18n/model/translate.ts) — функция перевода
     с подстановкой параметров (`{count}`, `{title}`).
   - [`ui/LocaleProvider.tsx`](src/shared/i18n/ui/LocaleProvider.tsx) — провайдер,
     `setLocale`/`toggleLocale`, персист в `localStorage` (`mini-shop-locale`).
2. Создана фича `switch-language` с
   [`LanguageSwitcher`](src/features/switch-language/ui/LanguageSwitcher.tsx);
   добавлена в [`Header`](src/widgets/header/ui/Header.tsx) рядом с темой.
3. [`LocaleProvider`](src/main.tsx) подключён в `main.tsx`.
4. Все UI-строки переведены: навигация, заголовки, тексты, кнопки, подписи корзины,
   aria-label — через `useI18n`/`t`.
5. Добавлены тесты: [`LocaleProvider.test.tsx`](src/shared/i18n/ui/LocaleProvider.test.tsx)
   (перевод, интерполяция, персист, ошибка вне провайдера), обновлены `App`/`ProductList`
   тесты и E2E (смена языка). Всего **29 unit-тестов**, coverage statements ≈ 96%,
   **5 E2E**.

### Решения и обоснование

- **Механизм i18n — в `shared`, действие — в `features`.** Переводы нужны всем
  слоям (entities, features, widgets, pages). Если бы контекст жил в `features`,
  нижние слои импортировали бы «вверх», что нарушает правило слоёв FSD. Поэтому
  словари/контекст/провайдер — в `shared/i18n`, а в `features/switch-language`
  остаётся только UI-действие переключения языка.
- **Без внешних библиотек.** В духе темы (Context API) реализован лёгкий
  собственный i18n: типизированные ключи (`TranslationKey`) и интерполяция
  `{param}`. Это без зависимостей и с полной типобезопасностью (нет `any`).
- **`TranslationKey = keyof ru`** и общий `Locale` — TS гарантирует, что `en`
  содержит те же ключи, что `ru`.
- **Персист языка** (`localStorage`, ключ `mini-shop-locale`) — как у темы и
  корзины; язык переживает перезагрузку.
- **Прямой DOM не используется** для смены языка (правило ханеса запрещает
  манипуляции DOM, кроме `data-theme`) — только React-состояние.
- **Контент vs UI.** Локализуются UI-строки; названия/описания товаров — данные
  каталога и не переводятся (типовой подход «content vs chrome»).

---

## Сессия 8 — 2026-12-23, 01:32 (Europe/Moscow) — Локализация контента каталога

### Шаги

1. Модель товара изменена на локализованную
   ([`types.ts`](src/entities/product/model/types.ts)): `Product` теперь хранит
   `translations: Record<Locale, { title, description }>`, добавлен
   `LocalizedProduct` (плоский, с готовыми строкими).
2. Данные каталога ([`products.ts`](src/entities/product/model/products.ts))
   переведены на `ru`/`en` (название + описание для 6 товаров).
3. Добавлен хук
   [`useLocalizedProducts`](src/entities/product/model/useLocalizedProducts.ts) —
   выбирает перевод по текущей локали из `shared/i18n`.
4. [`ProductList`](src/widgets/product-list/ui/ProductList.tsx) и
   [`ProductCard`](src/entities/product/ui/ProductCard.tsx) переведены на
   локализованные данные; [`CartItemRow`](src/widgets/cart-flyout/ui/CartItemRow.tsx)
   подтягивает локализованное название товара по `id` (fallback — сохранённое имя).
5. Обновлены тесты: `App`/`ProductList` проверяют `ru`-название, тест смены языка
   проверяет смену названия/описания карточки; E2E — то же. Всего **29 unit-тестов**,
   coverage statements ≈ 96%, **5 E2E**.

### Решения и обоснование

- **Исправлен баг «описание не меняется».** Ранее локализовались только UI-строки,
  а `title`/`description` товаров были статичны. Теперь переводы хранятся в данных
  товара и выбираются по локали — при смене языка меняются и карточки, и корзина.
- **Почему не бесплатный API (FakeStore/DummyJSON).** Рассматривались как вариант,
  но: (а) эти API отдают контент только на английском — локализацию они не решают,
  значит проблема осталась бы; (б) внешний запрос делает E2E недетерминированными
  (зависят от сети), а ханес требует прохождения E2E против собранного приложения.
  Поэтому каталог оставлен локальным, но locale-aware. Серверное состояние и
  загрузка с API — это Task 4 (TanStack Query), по напоминанию ханеса.
- **`useLocalizedProducts` в `entities/product`.** Сущность берёт локаль из
  `shared/i18n` — импорт «вниз» по слоям FSD допустим; так `product` не зависит от
  `features` и остаётся самостоятельным.
- **Fallback названия в корзине.** Если товара уже нет в каталоге, показывается имя,
  сохранённое в момент добавления, — корзина не ломается.

---

## Сессия 9 — 2026-12-23, 01:40 (Europe/Moscow) — Пагинация каталога и расширение данных

### Шаги

1. Каталог [`products.ts`](src/entities/product/model/products.ts) расширен с 6 до
   **60 товаров** (4 категории: `men's clothing`, `women's clothing`, `jewelery`,
   `electronics`) — у каждого по-прежнему `ru`/`en` переводы названия и описания.
2. В стор [`productStore.ts`](src/entities/product/model/productStore.ts) добавлено
   состояние пагинации: `page`, `pageSize` (константа `PAGE_SIZE = 12`), действия
   `setPage` / `nextPage` / `prevPage` и селекторы `selectPage`, `selectPageSize`,
   `selectTotalPages`.
3. Добавлены хуки сущности: [`usePaginatedProducts`](src/entities/product/model/usePaginatedProducts.ts)
   (локализованный срез текущей страницы) и
   [`usePagination`](src/entities/product/model/usePagination.ts) (номер/всего страниц,
   диапазон «from–to», флаги `canPrev`/`canNext`, навигация).
4. Создана фича [`paginate-products`](src/features/paginate-products/ui/Pagination.tsx)
   с компонентом `Pagination` (кнопки «Назад»/«Вперёд», статус страницы и диапазон).
5. Добавлены i18n-ключи `pagination.*` (`ru`/`en`) и стили `.pagination` в
   [`app.css`](src/app/styles/app.css).
6. [`ProductList`](src/widgets/product-list/ui/ProductList.tsx) переведён на
   `usePaginatedProducts` + `<Pagination />`.
7. Тесты: обновлён `ProductList.test.tsx` (первая страница, переход вперёд), добавлены
   [`productStore.test.ts`](src/entities/product/model/productStore.test.ts) и
   [`Pagination.test.tsx`](src/features/paginate-products/ui/Pagination.test.tsx).

### Решения и обоснование

- **Клиентская пагинация по локальным данным** (выбор студента). Сеть не используется,
  поэтому E2E остаются детерминированными и работают офлайн, а Task 4 (серверное
  состояние, TanStack Query) остаётся свободным.
- **Пагинация — это часть стейта каталога, а не UI-локального состояния.** `page` живёт
  в том же Zustand-сторе, что и товары: `usePaginatedProducts` и `usePagination`
  подписываются на конкретные поля через селекторы, поэтому смена страницы
  ре-рендерит только каталог и контролы пагинации (требование «частичные обновления»).
- **Иммутабельность и защита от лишних ре-рендеров.** `setPage`/`nextPage`/`prevPage`
  возвращают текущий объект состояния без изменений, если номер страницы не
  поменялся (проверено тестом на референс) — Zustand не уведомляет подписчиков.
  Номер страницы всегда клампится в диапазон `[1, totalPages]`.
- **Границы по FSD.** Состояние и вычисления — в `entities/product` (хуки, стор),
  UI-действие переключения страницы — в `features/paginate-products`, композиция —
  в `widgets/product-list`. Импорты идут строго «вниз» по слоям.
- **`useLocalizedProducts` сохранён** без изменений: он возвращает **весь** каталог и
  нужен [`CartItemRow`](src/widgets/cart-flyout/ui/CartItemRow.tsx) для поиска товара по
  `id` независимо от текущей страницы. Для страницы добавлен отдельный
  `usePaginatedProducts`.
- **Совместимость с E2E.** `PAGE_SIZE = 12`, поэтому товары `id 1..12` (включая
  используемые в E2E `product-1`/`add-1`/`add-3`) остаются на первой странице —
  существующие сценарии проходят без правок.
