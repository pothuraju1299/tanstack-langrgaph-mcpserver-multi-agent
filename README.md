# TanStack + MCP Forex Chatbot (TypeScript)

Minimal full-stack app:
- Frontend: React + Vite + TanStack Query + TanStack Router
- Backend: Express API + MCP server
- LLM: Local Llama model through Ollama using LangChain
- Feature: Ask for historical forex rate by date

## What is included

- `apps/web`: UI chatbox
- `apps/server`: 
  - `POST /api/chat` for chat responses
  - MCP tool server exposing `get_forex_rate`

## Requirements

- Node.js 20+
- npm 10+
- [Ollama](https://ollama.com/) running locally
- Llama model pulled locally, e.g.:

```bash
ollama pull llama3.1:8b
```

## Setup

```bash
npm install
cp apps/server/.env.example apps/server/.env
```

## Run

```bash
npm run dev
```

- Web: http://localhost:5173
- API: http://localhost:8787

## MCP server only

```bash
npm run mcp --workspace @app/server
```

This starts an MCP stdio server exposing tool:
- `get_forex_rate(date, base, quote)`

## Example prompt in UI

```text
Forex rate on 2024-01-15 USD to INR
```
