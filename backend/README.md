# AI backend для дневника «Освободить место для нового»

Backend: Cloudflare Worker в `cloudflare-worker.js`.

## Что делает
- Принимает сообщения только с GitHub Pages origin дневника.
- Не хранит переписку и не пишет её в логи.
- Хранит ключ AI-провайдера только в Worker Secrets.
- Поддерживает DeepSeek и Qwen через OpenAI-compatible Chat Completions.
- Ограничивает размер истории и частоту запросов.
- Разделяет системные инструкции психолога, бизнес-тренера, коуча и медицинского информационного помощника.

## Развёртывание
1. Создать Cloudflare Worker.
2. Вставить содержимое `cloudflare-worker.js` в редактор Worker и сохранить.
3. В Settings → Variables and Secrets добавить переменные:
   - `AI_PROVIDER`: `deepseek` или `qwen`.
   - `AI_MODEL`: модель провайдера.
4. Добавить секреты:
   - Для DeepSeek: `DEEPSEEK_API_KEY`.
   - Для Qwen: `QWEN_API_KEY` и переменную `QWEN_BASE_URL` (полный URL chat/completions из настроек своего Model Studio workspace).
5. Deploy. Проверить `https://<worker-name>.<account>.workers.dev/health`. Ответ должен содержать `ok: true` и `configured: true`.
6. Скопировать URL Worker. В личном дневнике будет добавлен этот адрес как `window.DIARY_AI_ENDPOINT` с путём `/api/chat`.

## Провайдеры
### DeepSeek
- `AI_PROVIDER=deepseek`
- `AI_MODEL=deepseek-flash`
- Secret: `DEEPSEEK_API_KEY`

### Qwen / Alibaba Cloud Model Studio
- `AI_PROVIDER=qwen`
- `AI_MODEL` — точное имя модели, доступное в твоём workspace.
- Secret: `QWEN_API_KEY`
- Variable `QWEN_BASE_URL` — полный URL совместимого Chat Completions endpoint из консоли Model Studio.

Не вставляй API-ключ в GitHub, HTML, JavaScript или сообщения чата. Вставляй его только в поле Secret в Cloudflare.

## Важно
AI-запросы передают выбранный пользователем текст и контекст дневника выбранному провайдеру. Интерфейс требует отдельного согласия перед отправкой. Это не медицинская диагностика и не замена очного специалиста.
