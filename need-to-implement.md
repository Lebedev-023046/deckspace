- [ ] Клиентское состояние
  - [ ] Глобальный state (Reatom)
  - [ ] UI state (модалки, фильтры, активные элементы)
  - [ ] Разделение: server state vs client state
  - [ ] Derived state (селекторы)

- [ ] Работа с запросами (API layer)
  - [ ] CRUD запросы
  - [ ] Обработка: loading / success / error
  - [ ] Retry механизм
  - [ ] Кэширование
  - [ ] Дебаунс запросов (поиск)

- [ ] CRUD сущностей
  - [ ] Create / Read / Update / Delete
  - [ ] Inline редактирование
  - [ ] Bulk actions

- [ ] Формы (react-hook-form + zod)
  - [ ] Multi-step форма
  - [ ] Валидация (zod)
  - [ ] Ошибки формы (UI + текст)
  - [ ] Reset / dirty state
  - [ ] Async validation

- [ ] Модалки / Dialogs
  - [ ] Открытие / закрытие
  - [ ] Вложенные сценарии (edit внутри списка)
  - [ ] Confirm dialogs: удаление
  - [ ] Confirm dialogs: критические действия

- [ ] Alerts / Notifications / Undo
  - [ ] Toast уведомления
  - [ ] Undo действия: удаление
  - [ ] Undo действия: изменение
  - [ ] Таймер на undo

- [ ] Optimistic updates
  - [ ] UI обновляется до ответа сервера
  - [ ] Rollback при ошибке
  - [ ] Индикация pending состояния

- [ ] Фильтрация / Поиск / Сортировка
  - [ ] Поиск с debounce
  - [ ] Фильтры (несколько параметров)
  - [ ] Сортировка
  - [ ] Комбинированные фильтры

- [ ] URL sync
  - [ ] Query params: фильтры
  - [ ] Query params: поиск
  - [ ] Query params: пагинация
  - [ ] Синхронизация UI ↔ URL
  - [ ] Deep linking

- [ ] Пагинация
  - [ ] Серверная пагинация
  - [ ] Управление страницами
  - [ ] Размер страницы

- [ ] Virtualized список
  - [ ] Для больших списков
  - [ ] Отдельный экран или режим
  - [ ] Оптимизация рендера

- [ ] Анимации
  - [ ] Появление/исчезновение элементов
  - [ ] Модалки
  - [ ] Списки (добавление/удаление)
  - [ ] Drag & drop

- [ ] Loading состояния
  - [ ] Skeleton loaders
  - [ ] Спиннеры
  - [ ] Частичная загрузка

- [ ] Empty states
  - [ ] Нет данных
  - [ ] Нет результатов поиска
  - [ ] Первый вход (onboarding-like)

- [ ] Error handling UI
  - [ ] Ошибки API
  - [ ] Ошибки форм
  - [ ] Fallback UI
  - [ ] Retry кнопки

- [ ] Auth (fake)
  - [ ] Логин / logout
  - [ ] Хранение токена (mock)
  - [ ] Protected routes

- [ ] Permissions / Roles
  - [ ] Роли: admin
  - [ ] Роли: user
  - [ ] Ограничения: CRUD доступ
  - [ ] Ограничения: UI скрытие элементов
  - [ ] Проверка прав на уровне UI и логики

- [ ] Архитектура
  - [ ] Разделение: UI
  - [ ] Разделение: state
  - [ ] Разделение: api
  - [ ] Разделение: domain logic
  - [ ] Feature-based структура
  - [ ] Переиспользуемые компоненты
  - [ ] Чистые абстракции

- [ ] UX мелочи
  - [ ] Disable кнопок при загрузке
  - [ ] Optimistic feedback
  - [ ] Hover / focus состояния
  - [ ] Accessibility
  - [ ] Keyboard navigation
        technical-requirements- [ ] Производительность
  - [ ] Мемоизация
  - [ ] Avoid лишних ререндеров
  - [ ] Lazy loading

- [ ] UI стек
  - [ ] shadcn/ui
  - [ ] Tailwind
  - [ ] Консистентные компоненты
  - [ ] Дизайн-система
