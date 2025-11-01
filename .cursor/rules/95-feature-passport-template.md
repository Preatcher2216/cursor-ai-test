# Шаблон «паспорта» фичи
```
Feature: <name>
Layer: features
Public API: features/<name> (index.ts)
Depends on: entities/..., shared/ui, shared/api
Routes/pages: /...
State: React Query (queries: <...>, mutations: <...>)
Edge cases: <ошибки/таймауты/пустые состояния>
Tests: unit (hooks/lib), component (ui), integration (feature flow), e2e (<critical flow>)
```
