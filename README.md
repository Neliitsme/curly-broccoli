# VerstaTestApp

Веб-приложение для управления заказами. Стек: .NET 9 (ASP.NET Core Web API) + React (Vite + TypeScript + MUI) +
PostgreSQL.

## Скриншоты

<img src="media/1.png" width="800">

<img src="media/2.png" width="800">

<img src="media/3.png" width="800">

## Требования

- .NET 9 SDK
- Node.js 20+
- Docker (для базы данных)
- dotnet-ef

## Запуск

### 1. База данных

Запустить PostgreSQL в Docker:

```bash
docker compose up -d
```

### 2. Применить миграции

```bash
cd VerstaTestApp.Api
dotnet ef database update
```

### 3. API

```bash
cd VerstaTestApp.Api
dotnet run
```

API будет доступен на `http://localhost:5020`.  
Swagger UI: `http://localhost:5020/swagger`

### 4. Фронтенд

В отдельном терминале:

```bash
cd frontend
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`.
