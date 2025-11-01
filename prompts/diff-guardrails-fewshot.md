# Few‑shot: Безопасные многофайловые правки (unified diff)

RULES
- Формат: ТОЛЬКО unified diff между BEGIN_DIFF/END_DIFF.
- Изменять можно ТОЛЬКО внутри путей из SCOPE.
- Не добавляй зависимости и новые файлы без явного запроса.
- Если задача невыполнима в заданном скоупе — верни {"status":"error","reason":"out of scope"} (без диффа).

SCOPE
{{scope_paths}}  # пример: apps/web/(profile), packages/ui

EXAMPLE (фрагмент одного hunk'а)
BEGIN_DIFF
@@ apps/web/(profile)/Profile.tsx:BEGIN:ProfileSkeleton
- return <div>Loading...</div>
+ return <Skeleton className="h-6 w-32" />
@@ END:ProfileSkeleton
END_DIFF

TASK
"Замени временную заглушку на <Skeleton/> из packages/ui в соответствующих компонентах"

EXPECTED
- Каждый hunk ограничен контекстными маркерами, если указаны.
- Нет несвязанных изменений и правок вне SCOPE.
