# AI API для личного дневника

API-модуль для Vercel: `/api/chat`. Сам дневник остаётся на GitHub Pages.

## Развёртывание
1. Импортировать этот GitHub-репозиторий в Vercel.
2. В настройках проекта установить Root Directory в корень репозитория.
3. В Settings → Environment Variables добавить:
   - `AI_PROVIDER=deepseek`
   - `AI_MODEL=deepseek-flash`
   - `DEEPSEEK_API_KEY` — Secret с ключом из кабинета DeepSeek.
4. Нажать Deploy / Redeploy.
5. Проверить endpoint: `https://ИМЯ-ПРОЕКТА.vercel.app/api/chat` (GET вернёт 405 — это ожидаемо; чат использует POST).

## Переключение на Qwen
Вместо DeepSeek задать:
- `AI_PROVIDER=qwen`
- `AI_MODEL` — точное имя модели, доступной в выбранном регионе Model Studio.
- `QWEN_API_KEY` — Secret.
- `QWEN_BASE_URL` — полный URL совместимого chat/completions endpoint.

## Безопасность
Ключи хранятся только в Vercel Environment Variables. Не помещать ключи в GitHub, HTML или JavaScript. API принимает запросы только с origin личного дневника GitHub Pages. История не записывается в базу данных и не логируется приложением; сообщения передаются выбранному AI-провайдеру для генерации ответа.
