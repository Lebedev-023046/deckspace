# Pencil Prompts

## Общий дизайн-направление продукта

- [ ] Единый визуальный стиль для всех страниц
  - [ ] Темная тема
  - [ ] Product / SaaS эстетика
  - [ ] Использовать компоненты и паттерны из `shadcn/ui`
  - [ ] Современный интерфейс с чистой иерархией, акцентом на продуктивность и читаемость
  - [ ] Плотный, но не перегруженный layout
  - [ ] Акцент на панелях, карточках, таблицах, диалогах, фильтрах и dashboard-композиции
  - [ ] Цветовая палитра: глубокий графитовый фон, светлый текст, нейтральные бордеры, 1 акцентный цвет для primary actions
  - [ ] Визуально консистентные состояния: default, hover, focus, selected, disabled, loading, error, success
  - [ ] Обязателен responsive layout для desktop и mobile
  - [ ] Использовать реальные UX-паттерны продукта, а не маркетинговый лендинг

## Глобальный master prompt

- [ ] Master prompt
  - [ ] Prompt:

```text
Design a dark-mode SaaS task management application as a real product interface, not a landing page. Use a consistent product design system inspired by shadcn/ui components and patterns. The interface should feel modern, structured, and productivity-focused, with clear information hierarchy, clean spacing, subtle borders, soft shadows, and polished dark surfaces. Use reusable UI primitives such as cards, tables, badges, tabs, dialogs, dropdown menus, command/search inputs, form controls, pagination, toasts, and skeleton states. Prioritize dashboards, admin panels, data-heavy views, and practical workflows. The result must look like a production-ready React SaaS app with consistent dark theme styling across all screens, responsive behavior for desktop and mobile, accessible contrast, strong hover/focus states, and realistic empty/loading/error states.
```

## Страница `/login`

- [ ] Prompt для `/login`
  - [ ] Prompt:

```text
Design a dark-mode SaaS login page for a React task management app. Use a centered authentication layout with a polished product feel, not a marketing hero. Include a compact card-based login form built with shadcn/ui-style components. The page should support fake authentication with role selection between admin and user. The visual style must be minimal, premium, and consistent with a dark enterprise product. Use clean typography, subtle panel contrast, muted helper text, visible validation states, and strong primary CTA styling. Show how loading and error states look inside the form. The page should feel like the entry point to a serious internal product.
```

- [ ] Обязательные блоки
  - [ ] Лого или wordmark продукта
  - [ ] Заголовок и короткий supporting text
  - [ ] Поле email или username
  - [ ] Поле password
  - [ ] Выбор fake-роли `admin` / `user`
  - [ ] Primary button для входа
  - [ ] UI для loading state
  - [ ] UI для form error state
  - [ ] Secondary helper section с тестовыми данными или подсказкой

## Страница `/dashboard`

- [ ] Prompt для `/dashboard`
  - [ ] Prompt:

```text
Design a dark-mode SaaS dashboard page for a task management system. Use a professional productivity-focused layout with a top app header, left navigation sidebar, and a content area composed of summary cards, analytics widgets, status breakdowns, and quick links. The design should use shadcn/ui-inspired cards, tabs, badges, charts, filters, and compact list widgets. Emphasize clear hierarchy, dense but readable data presentation, and strong visual grouping. The dashboard should feel like the command center of a serious product, with deep links into filtered task views and role-aware widgets.
```

- [ ] Обязательные блоки
  - [ ] App shell: sidebar + top bar
  - [ ] Глобальный поиск или command input
  - [ ] Summary cards по задачам
  - [ ] Блок просроченных задач
  - [ ] Breakdown по статусам
  - [ ] Breakdown по приоритетам
  - [ ] Виджет активности или последних изменений
  - [ ] Быстрые переходы в `/tasks` с deep-link фильтрами
  - [ ] Role-based widget states
  - [ ] Empty / loading / error variants

## Страница `/tasks`

- [ ] Prompt для `/tasks`
  - [ ] Prompt:

```text
Design a dark-mode SaaS tasks management page for a React application. This is the main data-heavy screen of the product. Create a professional interface with a left sidebar, top toolbar, filters row, and a large task table or advanced list view. Use shadcn/ui-inspired table, dropdown menus, badges, checkboxes, pagination, search input, select controls, dialogs, and inline-edit patterns. The page must support server-style pagination, debounced search, sorting, multiple filters, bulk actions, role-based actions, and URL-synced controls. The interface should feel efficient, scalable, and built for daily use by a team.
```

- [ ] Обязательные блоки
  - [ ] App shell: sidebar + top bar
  - [ ] Заголовок страницы и action buttons
  - [ ] Search input
  - [ ] Панель фильтров
  - [ ] Сортировка
  - [ ] Таблица или list view задач
  - [ ] Checkbox selection для bulk actions
  - [ ] Inline edit UI для части полей
  - [ ] Role-based row actions
  - [ ] Pagination
  - [ ] Page size selector
  - [ ] Empty state
  - [ ] Loading skeleton state
  - [ ] Error state with retry

## Страница `/tasks/new`

- [ ] Prompt для `/tasks/new`
  - [ ] Prompt:

```text
Design a dark-mode SaaS multi-step task creation page for a React product. The screen should use a structured form workflow with shadcn/ui-inspired form controls, step indicators, cards, validation messages, helper text, and sticky action areas. The design must feel practical and product-oriented, with clear visual progress, grouped field sections, and strong focus on usability. Show how the interface handles validation, dirty state, async validation hints, and navigation between steps. The page should look like a serious enterprise workflow rather than a simple form.
```

- [ ] Обязательные блоки
  - [ ] Stepper или progress navigation
  - [ ] Блок шага 1: базовая информация
  - [ ] Блок шага 2: детали задачи
  - [ ] Блок шага 3: дополнительные настройки
  - [ ] Validation states
  - [ ] Async validation hint/state
  - [ ] Sticky footer с кнопками `Back`, `Next`, `Create`
  - [ ] Reset / discard action
  - [ ] Unsaved changes warning pattern

## Страница `/tasks/:taskId`

- [ ] Prompt для `/tasks/:taskId`
  - [ ] Prompt:

```text
Design a dark-mode SaaS task details page for a task management app. The page should present a complete task profile with strong information hierarchy and product-level density. Use shadcn/ui-inspired cards, badges, tabs, separators, dropdown menus, avatars, comment blocks, and side panels. The screen should combine readable task content, metadata, assignee details, project info, tags, comments, and related actions. Include status controls, priority controls, critical actions, and role-aware permissions. The design should feel like a practical workspace for reviewing and managing one task in depth.
```

- [ ] Обязательные блоки
  - [ ] Заголовок задачи и breadcrumb
  - [ ] Статус, приоритет, дедлайн, исполнитель
  - [ ] Основное описание задачи
  - [ ] Проект, теги и метаданные
  - [ ] Блок комментариев
  - [ ] История изменений или activity feed
  - [ ] Actions panel с edit/archive/delete/restore
  - [ ] Confirm action entry points
  - [ ] Undo feedback area or toast behavior reference
  - [ ] Loading / fallback / permission denied variants

## Страница `/tasks/:taskId/edit`

- [ ] Prompt для `/tasks/:taskId/edit`
  - [ ] Prompt:

```text
Design a dark-mode SaaS full task edit page for a React application. The screen should feel like an advanced editing workflow with a structured form layout, prefilled content, contextual metadata, and clear save/discard actions. Use shadcn/ui-style form fields, cards, tabs or grouped sections, validation messages, and sticky actions. The interface should communicate editable vs read-only fields, dirty state, permissions, and save progress. It should feel robust enough for a real internal product where users update important records.
```

- [ ] Обязательные блоки
  - [ ] Prefilled form layout
  - [ ] Группы полей по смыслу
  - [ ] Save / discard actions
  - [ ] Dirty state indicator
  - [ ] Validation states
  - [ ] Loading state при первичной загрузке формы
  - [ ] Error state при невозможности загрузить данные
  - [ ] Permission-based disabled/read-only fields

## Страница `/board`

- [ ] Prompt для `/board`
  - [ ] Prompt:

```text
Design a dark-mode SaaS kanban board page for a task management product. The layout should be a polished productivity interface using shadcn/ui-inspired cards, badges, avatars, dropdowns, filters, and toolbar controls. Create multiple task columns with clear status grouping, smooth drag-and-drop affordances, role-aware controls, and animated card movement. The interface should feel organized and practical, balancing visual richness with high information density. This is not a playful board, but a professional product board for real work.
```

- [ ] Обязательные блоки
  - [ ] Toolbar с фильтрами
  - [ ] Search input
  - [ ] Несколько колонок по статусам
  - [ ] Карточки задач с ключевыми метаданными
  - [ ] Drag handle или явные drag affordances
  - [ ] Quick actions на карточке
  - [ ] Role-based restrictions
  - [ ] Empty column state
  - [ ] Loading board state
  - [ ] Error / rollback feedback reference

## Страница `/tasks/virtualized`

- [ ] Prompt для `/tasks/virtualized`
  - [ ] Prompt:

```text
Design a dark-mode SaaS high-performance tasks page focused on virtualization and dense data rendering. The screen should look like an advanced internal tool for handling very large datasets. Use shadcn/ui-inspired controls and a highly optimized list or table presentation with sticky headers, compact rows, efficient spacing, and technical product aesthetics. The interface should visually communicate scale, speed, and operational efficiency while staying consistent with the rest of the product.
```

- [ ] Обязательные блоки
  - [ ] Compact toolbar
  - [ ] Search input
  - [ ] Базовые фильтры
  - [ ] Virtualized list/table area
  - [ ] Sticky header
  - [ ] Dense row design
  - [ ] Loading state for huge dataset
  - [ ] Empty state
  - [ ] Error state

## Страница `/profile`

- [ ] Prompt для `/profile`
  - [ ] Prompt:

```text
Design a dark-mode SaaS user profile and preferences page for a task management app. Use a calm account-settings layout with shadcn/ui-inspired cards, form controls, separators, badges, switches, and action buttons. The page should show user identity, role, access level, and local UI preferences. Keep the interface product-like and clean, with settings grouped into clear sections. The page should feel like a functional part of a larger SaaS system rather than a social profile.
```

- [ ] Обязательные блоки
  - [ ] User summary card
  - [ ] Role and permissions overview
  - [ ] UI preferences section
  - [ ] Toggle/switch controls
  - [ ] Local settings save behavior
  - [ ] Logout action
  - [ ] Disabled or read-only states where needed

## Страница `/admin/users`

- [ ] Prompt для `/admin/users`
  - [ ] Prompt:

```text
Design a dark-mode SaaS admin users management page for an internal product. The interface should look like a serious admin panel with shadcn/ui-inspired data table patterns, role badges, dropdown actions, filters, search, and permission-related UI states. Emphasize clean governance and control rather than generic CRM styling. The screen should clearly communicate that this area is restricted to administrators and should include loading, empty, and restricted-access variants.
```

- [ ] Обязательные блоки
  - [ ] Admin page header
  - [ ] Таблица пользователей
  - [ ] Search input
  - [ ] Фильтр по ролям
  - [ ] Role badges
  - [ ] Change role action
  - [ ] Permissions preview
  - [ ] Empty state
  - [ ] Loading state
  - [ ] Access denied variant

## Промпты для общих состояний и паттернов

- [ ] Prompt для global dialogs
  - [ ] Prompt:

```text
Design a set of dark-mode SaaS dialog windows for a React task management product using shadcn/ui-inspired components. Include create, edit, confirm delete, archive, and critical action dialogs. Use layered dark surfaces, clear headings, supportive helper text, visible destructive actions, strong focus states, and polished spacing. The dialogs should feel reusable and consistent across a serious internal product.
```

- [ ] Prompt для toast / undo
  - [ ] Prompt:

```text
Design dark-mode SaaS toast notifications and undo interaction patterns for a task management app. Use shadcn/ui-inspired toast styling with success, error, warning, and info states. Include a destructive-action undo toast with countdown behavior and clear CTA hierarchy. The UI should feel subtle but highly usable in a professional data-heavy product.
```

- [ ] Prompt для loading / empty / error states
  - [ ] Prompt:

```text
Design a reusable set of dark-mode SaaS UI states for loading, empty, no-search-results, first-time onboarding, and error fallback screens in a task management app. Use shadcn/ui-inspired skeletons, placeholders, cards, buttons, muted icons, and retry actions. The states should feel product-grade, consistent, and realistic for a production React application.
```

- [ ] Prompt для app shell
  - [ ] Prompt:

```text
Design a dark-mode SaaS application shell for a task management product using shadcn/ui-inspired navigation patterns. Include a left sidebar, top header, page title region, command/search input, user menu, breadcrumbs, and responsive behavior. The shell should serve as the consistent structural foundation across dashboard, tasks, board, profile, and admin pages.
```
