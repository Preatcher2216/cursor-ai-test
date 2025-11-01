# TypeScript
- `strict: true`, включены: `noImplicitAny`, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`.
- Запрещён `any` в прод-коде. Используй `unknown` + сужение типа.
- Публичные API имеют **явные возвращаемые типы**.
- **Моделирование домена:** типы в `shared/lib/types` или публичном API сущности/фичи.
- **Discriminated unions** для состояний (e.g. `{ status: "loading"|"error"|"success", ... }`).
- `type` для композиции/объединений; `interface` для контрактов и расширения.
- Дженерики — только при реальной обобщаемости. Избегай избыточных.
