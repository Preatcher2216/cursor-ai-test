# Few‑shot: План для агента (Cursor Plan Mode)

RULES
- Сначала выдавай ПЛАН (markdown), затем — по кнопке выполняется.
- План должен включать: Scope, Steps, Commands, Validation, Risks, DoD.
- Будь конкретным: какие файлы/слои FSD затрагиваются.

EXAMPLE
[INPUT] "Перевести страницу профиля на RSC, добавить Skeleton, прогнать линт/тесты; правки только в apps/web/(profile) и packages/ui"
[OUTPUT]
## Scope
- apps/web/(profile), packages/ui

## Steps
1. Обновить ProfilePage на серверный компонент.
2. Добавить Skeleton в блоки загрузки.
3. Обновить stories для Skeleton.
4. Прогнать линтер и тесты.

## Commands
- pnpm lint
- pnpm test -w e2e

## Validation
- Типы без ошибок; линт без ошибок; тесты зелёные.
- Визуальный скриншот страницы профиля.

## Risks
- RSC несовместимость сторонних хуков.
- Скелетон перекрывает контент.

## DoD
- RSC без регрессий; сторисы обновлены; e2e стабилен.

TASK
[INPUT] "{{high_level_task_with_scope}}"
