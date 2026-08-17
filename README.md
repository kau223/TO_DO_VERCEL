# TO_DO_VERCEL

Aplicação simples de Todo com frontend estático (vanilla JS) e backend em ASP.NET Core (Web API). O frontend fornece uma UI minimalista que salva itens no localStorage por padrão. O backend (backend/TodoApi) já tem scaffold do ASP.NET Core + Entity Framework Core (migrations) para persistência, pronto para ser ligado ao frontend.

## Stack
- Linguagens: C# (ASP.NET Core) e JavaScript / HTML / CSS
- Runtime / framework: ASP.NET Core Web API (backend) e SPA estático em HTML/JS (frontend)
- Ferramentas notáveis:
  - Entity Framework Core (migrations em backend/TodoApi/Migrations)
  - Docker (Dockerfiles para frontend e backend)
  - Vercel (vercel.json) para deployment do frontend

## Estrutura do repositório
```
backend/
  TodoApi/
    Controllers/          # Controladores Web API (TodoController.cs)
    Data/                 # DbContext (AppDbContext.cs)
    Models/               # Models (TodoItem.cs)
    Migrations/           # Migrations EF Core
    Program.cs
    TodoApi.csproj
    Dockerfile
    TodoApi.http          # Requisições de exemplo
frontend/
  index.html              # UI (SPA)
  app.js                  # Lógica frontend (usa localStorage por padrão)
  style.css               # Estilos
  nginx.conf
  Dockerfile
docker-compose.yml       # Compose para rodar localmente (backend + possivelmente DB)
vercel.json              # Configuração de deploy estático (frontend)
.gitignore
```

## Como rodar — Frontend (rápido)
Basta abrir `frontend/index.html` no navegador, ou servir a pasta `frontend` com um servidor estático.

Exemplos:
- Com Python:
```bash
python -m http.server 8080 --directory frontend
# abrir http://localhost:8080
```

- Com Node:
```bash
npx http-server frontend -p 8080
# abrir http://localhost:8080
```

Observação: a UI atual salva os todos no localStorage (arquivo `frontend/app.js`).

## Como rodar — Backend (local)
Pré-requisitos: .NET SDK instalado.

```bash
cd backend/TodoApi
dotnet restore
dotnet build

# Opcional: aplicar migrations (configure a connection string antes)
# Instale a ferramenta se necessário:
# dotnet tool install --global dotnet-ef
dotnet ef database update

# Executar a API
dotnet run
```

Pontos importantes:
- Configure a connection string antes de rodar migrations / a aplicação (ex.: via appsettings.json ou variáveis de ambiente `ConnectionStrings__DefaultConnection`).
- Verifique `Program.cs` / `appsettings.*` para porta e configuração de CORS, caso o frontend precise chamar a API.

## Docker / Docker Compose
O repositório inclui Dockerfiles e `docker-compose.yml` para subir serviços juntos (frontend, backend e normalmente um banco de dados).

Exemplo:
```bash
docker-compose up --build
```
Ajuste variáveis de ambiente (connection strings, ASPNETCORE_ENVIRONMENT, etc.) no `docker-compose.yml` ou em um `.env` conforme necessário.

## Deploy
- Frontend: preparado para deploy estático (vercel.json) — pode ser publicado no Vercel.
- Backend: deve ser deployado separadamente (container em um provedor de containers, Azure App Service, etc.). Após deploy, ajuste o frontend para consumir os endpoints do backend em vez do localStorage.

## Observações / caveats
- Atualmente o frontend salva tudo em localStorage; não faz chamadas ao backend por padrão.
- Backend possui migrations e DbContext (EF Core) — é necessário configurar o provedor de banco e conexão para persistência.
- Há um arquivo de exemplo `backend/TodoApi/TodoApi.http` com requisições de teste.
---
