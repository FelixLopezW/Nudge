# Formself — Project Context
> Give this file to Claude in VS Code at the start of every session.
> Say: "Read CONTEXT.md and use it as the full project context before we begin."

---

## What We're Building
**Formself** is an AI-powered content automation platform for YouTube creators (and all content creators broadly). It uses a suite of AI agents — powered by the Anthropic API — to handle editing, thumbnails, titles, SEO, growth analysis, and short-form clips automatically. The core differentiator is a **Personality Profiler Agent** that builds a "creator DNA" profile from uploaded footage, which every other agent pulls from to ensure all output matches the creator's unique voice and style.

---

## The Product — Six Core AI Agents

### 1. Personality Profiler Agent *(The Secret Weapon)*
- Watches uploaded footage, listens to voice patterns, detects humor style
- Classifies creator type: reactor, strategist, chaotic player, etc.
- Builds a persistent "creator DNA" profile
- Every other agent references this profile — it's the central nervous system

### 2. Edit Intelligence Agent
- Detects highest-energy moments: boss kills, funny deaths, unexpected moments, chat reactions
- Scores and ranks moments
- Assembles video in a style matching the creator's DNA (calm/cinematic vs. chaotic/meme-heavy)

### 3. Thumbnail Agent
- Pulls best frame from video
- Generates thumbnail matching established channel visual identity
- A/B tests thumbnail variations automatically post-upload

### 4. Title & SEO Agent
- Generates title options based on what actually happened in the video
- Cross-references trending topics in the creator's niche that week
- Optimized for YouTube search

### 5. Channel Growth Agent
- Analyzes past video performance
- Surfaces insights: "dungeon run videos perform 40% better than questing videos"
- Identifies what drives watch time in the first 30 seconds

### 6. Shorts/Clip Agent
- Cuts long-form video into 3–5 YouTube Shorts or TikTok clips
- Uses highest-energy moments
- Resizes for vertical format
- Queues for posting automatically

---

## Tech Stack

### Frontend
- **Framework:** Angular (TypeScript)
- **IDE:** VS Code with Claude AI companion

### Backend
- **Runtime:** Node.js
- **Framework:** Express
- **Language:** TypeScript
- **AI:** Anthropic API (`@anthropic-ai/sdk`) — powering all agents

### Infrastructure
- **Local Dev:** Docker (Windows) via `docker-compose`
- **Production Target:** Microsoft Azure
  - Azure App Service or Container Apps (hosting)
  - Azure SQL or Cosmos DB (database)
  - Azure Blob Storage (video/asset storage)
  - Azure Media Services (video processing, TBD)

---

## Project Structure (Monorepo)
```
formself/
├── frontend/               # Angular app
│   ├── src/
│   ├── angular.json
│   └── Dockerfile
├── backend/                # Node + Express API
│   ├── src/
│   │   ├── agents/         # One file per AI agent
│   │   ├── routes/
│   │   └── index.ts
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml      # Runs frontend + backend together
├── .env                    # API keys and config (never commit this)
└── CONTEXT.md              # This file
```

---

## What to Build First
1. Full website UI (marketing landing page + app shell)
2. Docker setup — both frontend and backend running locally with `docker-compose up`
3. Backend API scaffold with agent route structure
4. Anthropic API integration in backend
5. Agent logic (starting with Personality Profiler)

---

## Proof of Concept — Creator Channels
The founder is running three YouTube channels as live proof that the platform works across verticals:

| Channel | Style | Status |
|---|---|---|
| WoW (World of Warcraft) | Casual, story-driven, new player | Starting now |
| MMA Training Journey | Combat sports, transformation arc | 1 month into training |
| Fitness/Workout | Workout content | Planned |

- All three channels cross-promote each other
- All three are managed using Formself agents
- WoW channel: screen record + mic, making ALL first decisions (class, race, name) on camera
- Founder is based in **Lubbock, TX**

---

## Brand Notes
- **Name:** Formself
- **Meaning:** "Form" = the format, craft, and shape of your content. "Self" = the personality layer that makes it uniquely yours.
- **Audience:** All content creators (launch focus: gaming/YouTube, then expand)
- **Tone:** Premium, intelligent, creator-first. Not corporate. Not gimmicky.

---

## Key Decisions Made
- Backend language: **Node.js + Express** (TypeScript, pairs naturally with Angular, best Anthropic SDK support)
- Hosting: **Docker locally → Azure in production**
- Database: Azure SQL or Cosmos DB (TBD based on data model)
- The Personality Profiler is the core moat — prioritize it in agent architecture

---

## How to Use This File
At the start of each VS Code session with Claude, say:
> "Read CONTEXT.md first. We're building Formself — an AI agent platform for content creators. Here's what I need help with today: [your task]"

This ensures Claude always has full project context without you re-explaining everything.
