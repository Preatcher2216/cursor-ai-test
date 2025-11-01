# React Query
- **Ключи запросов** централизованно: `shared/api/queryKeys`.
- Дефолты: `staleTime` по ресурсу, `retry` ≤ 2, `refetchOnWindowFocus: false` где уместно.
- Мутации: явные сайд‑эффекты (invalidate/optimistic update), корректный откат при ошибке.
- Единый тип ошибки API и маппинг в `shared/api/errors`.
- Кэш не использовать как источник правды для форм; для форм — локальное состояние.
