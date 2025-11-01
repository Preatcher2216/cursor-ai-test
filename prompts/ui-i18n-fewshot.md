# Few‑shot: Короткие UI‑тексты (i18n) → строгий JSON

RULES
- Верни ТОЛЬКО JSON { "title": string, "description": string, "cta": string } между маркерами.
- EN‑US, без эмодзи, кратко.

CONSTRAINTS
- title ≤ 40 символов, description ≤ 120, cta ≤ 20.

EXAMPLES
[INPUT] "Empty state for Profile page while loading"
[OUTPUT]
BEGIN_OUTPUT
{"title":"Loading profile","description":"Please wait while we fetch your data","cta":"Refresh"}
END_OUTPUT

[INPUT] "Error state when profile not found"
[OUTPUT]
BEGIN_OUTPUT
{"title":"Profile not found","description":"We couldn't find this profile. Check the link or try again later.","cta":"Go home"}
END_OUTPUT

TASK
[INPUT] "{{ux_note}}"
