# Few‑shot: Conventional Commits → строгий JSON

RULES
- Верни ТОЛЬКО один JSON между маркерами BEGIN_OUTPUT/END_OUTPUT.
- Без пояснений, кода и форматирования вне JSON.
- Если задача невыполнима — верни: {"status":"error","reason":"..."}

TYPE (TS)
type Commit = { type: "feat"|"fix"|"refactor"|"docs"; scope: string; summary: string }

CONSTRAINTS
- summary ≤ 60 символов, нижний регистр, без точки в конце.
- scope — kebab-case.

EXAMPLES
[INPUT] "Add loading skeleton to Profile page"
[OUTPUT]
BEGIN_OUTPUT
{"type":"feat","scope":"profile","summary":"add loading skeleton"}
END_OUTPUT

[INPUT] "Fix SSR crash when user has no avatar"
[OUTPUT]
BEGIN_OUTPUT
{"type":"fix","scope":"ssr","summary":"prevent crash when avatar is missing"}
END_OUTPUT

# АНТИПРИМЕР (неправильно): fix(ssr): prevent crash...
# ПРАВИЛЬНО: возвращать только JSON как выше.

TASK
[INPUT] "{{task_title}}"

EXPECTED
- Проверь соответствие типу Commit и ограничениям.
- Если не соответствует — сгенерируй заново, но выводи только финальный JSON между маркерами.
