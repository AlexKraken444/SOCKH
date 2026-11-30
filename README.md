# Официальный портал СОКШ

Сайт Союза Объединённых Классов Школы на Next.js. Главная страница содержит флаг и государственную символику, `/constitution` показывает опубликованный текст, а `/admin` позволяет его изменить. При первом запуске Конституция пуста.

## Размещение на Vercel

1. Импортируйте [AlexKraken444/SOCKH](https://github.com/AlexKraken444/SOCKH) в Vercel. Оставьте **Framework Preset: Next.js** и корень репозитория в качестве **Root Directory**.
2. Подключите Upstash Redis из Vercel Marketplace. Для окружения Production должны быть доступны `UPSTASH_REDIS_REST_URL` и `UPSTASH_REDIS_REST_TOKEN`. Для Preview используйте отдельную базу, если редактор нужен и там.
3. Добавьте секрет `ADMIN_PASSWORD` со случайным паролем длиной от 20 символов. Для генерации используйте `node -e "console.log(require('node:crypto').randomBytes(24).toString('base64url'))"`.
4. После добавления переменных выполните повторный деплой. Откройте `/admin`, введите пароль, внесите текст и нажмите «Опубликовать». Пустой текст снимает редакцию с публикации.

Конституция хранится в Redis и сохраняется между деплоями. Без настроек Redis и пароля публичные страницы доступны, а публикация через редактор недоступна. При смене пароля прежние сеансы завершаются.

## Локальный запуск

Понадобится Node.js 22 или новее. В PowerShell из корня проекта выполните:

```powershell
npm.cmd install
$sockhAdmin = node -e "console.log(require('node:crypto').randomBytes(24).toString('base64url'))"
$env:ADMIN_PASSWORD = $sockhAdmin
Write-Host "Пароль для локального /admin — $sockhAdmin"
npm.cmd run dev
```

Откройте [http://localhost:3000](http://localhost:3000). Без подключения Redis локальные публикации сохраняются в `.data/constitution.json`. Для проверки производственной сборки выполните `npm.cmd run build`.
