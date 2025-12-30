# AI Agent Control Center

A full-stack AI agent management platform that allows you to create AI agents, chat with them, manage conversations, and monitor real-time metrics via a live dashboard.

This project demonstrates:

- Clean backend architecture
- Agent-based LLM orchestration
- Persistent conversations & messages
- Real-time metrics using Server-Sent Events (SSE)
- Modern React frontend with Tailwind v4

---

## Tech Stack

### Backend

- Node.js (Express)
- MySQL (WAMP / phpMyAdmin)
- `mysql2`
- Hugging Face Inference API
- Server-Sent Events (SSE)

### Frontend

- React (Vite)
- Tailwind CSS v4
- Recharts (charts)

---

## Core Features

### Agents

- Create AI agents with:
  - Name
  - System Prompt (defines role: Sales, Support, etc.)
  - Provider + Model (Hugging Face, extensible)
- Update agents
- Delete agents

### Chat

- Select an agent
- Create conversations per agent
- Persistent message history
- Enforced agent behavior via system prompt

### Conversations

- List conversations per agent
- Soft delete conversations (`is_deleted`)
- Auto-generated titles (LLM-generated, short & clean)
- Immediate frontend updates (no refresh)

### Dashboard (Live Metrics)

- Real-time streaming via SSE
- Metrics displayed:
  - Total message count (from DB)
  - Latest latency (ms)
  - Tokens out (if available)
- Latency trend chart (last N points)

---


## Database Schema

### agents

- `id` (uuid, PK)
- `name`
- `system_prompt`
- `provider`
- `model`
- `created_at`

### conversations

- `id` (uuid, PK)
- `agent_id` (FK)
- `title`
- `is_deleted` (tinyint, default 0)
- `deleted_at`
- `created_at`

### messages

- `id` (uuid, PK)
- `conversation_id` (FK)
- `role` (`user` / `assistant`)
- `content`
- `tokens_in`
- `tokens_out`
- `latency_ms`
- `created_at`

---

## Backend Setup

### Requirements

- Node.js 18+
- MySQL (WAMP recommended)
- Hugging Face account + token

### Install

```bash
cd backend
npm install
```
