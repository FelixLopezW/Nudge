# Formself — Dev Journal

A running log of what I'm building, every decision I made, and why I made it.
Built solo. Learning in public.

---

## What is Formself?

Formself is an AI-powered content automation platform for YouTube creators. It uses a suite of AI agents — all powered by the Anthropic API — to handle the parts of content creation that don't require creativity: editing decisions, thumbnails, titles, SEO, growth analysis, and short-form clips.

The core idea is a **Personality Profiler Agent** that watches your footage and builds a "creator DNA" profile — your humor style, pacing preference, speaking patterns, energy level. Every other agent pulls from that profile so the output always sounds and feels like *you*, not like a generic AI tool.

I'm also running three YouTube channels as live proof that it works across verticals: World of Warcraft, MMA training, and fitness. All three are managed using Formself agents.

---

## Tech Stack — and Why

### Frontend: Angular (TypeScript)

I chose Angular over React or Vue for a few reasons:

- **Structure by default.** Angular enforces a consistent project structure (components, services, routing) which matters when you're building something with this many moving parts. React gives you total freedom, which sounds good until your codebase becomes a mess.
- **TypeScript first.** Angular is built around TypeScript — not bolted on. For a project with complex data models (AI agent states, creator profiles, video metadata), strong typing catches bugs before they become runtime errors.
- **Routing is built in.** React needs React Router as a separate package. Angular's router is part of the framework — battle-tested, feature-rich, and consistent.

I'm using **standalone components** throughout — no NgModules. This is the modern Angular (v17+) way of doing things. It keeps each component self-contained: it declares its own imports rather than relying on a shared module. Cleaner, easier to lazy load, easier to reason about.

### Backend: Node.js + Express (TypeScript)

The backend runs on Node.js with Express as the framework. Why not Python/FastAPI (which was my starting point)?

- **Same language as the frontend.** TypeScript on both sides means I can share types between the frontend and backend later — no duplication, no translation.
- **Best Anthropic SDK support.** The `@anthropic-ai/sdk` is a Node.js/TypeScript package first. It works in Python too but the TypeScript SDK is the most mature.
- **Express is minimal.** I don't need a heavyweight framework. Express gives me routing, middleware, and nothing else — I only add what I need.

### AI: Anthropic API (`@anthropic-ai/sdk`)

All six agents are powered by Claude (Anthropic's model). Why Anthropic over OpenAI?

- Claude handles long-context tasks better — analyzing a 30-minute video transcript without losing coherence is exactly the kind of task Claude excels at.
- The API design is clean and the TypeScript SDK is well-maintained.
- Claude is less likely to refuse creative tasks or add unnecessary caveats to content recommendations.

### Infrastructure: Docker → Azure

Local development runs in Docker via `docker-compose`. Both the frontend and backend containers spin up with one command: `docker-compose up`. This means anyone cloning the repo can run the full stack without installing dependencies manually.

Production target is **Microsoft Azure**:
- Azure App Service or Container Apps for hosting
- Azure Blob Storage for video/asset storage
- Azure SQL or Cosmos DB for the database (TBD)

---

## Architecture Decisions

### Persistent Shell Layout (No Page Resets on Navigation)

One of the first architecture decisions in the frontend was how to handle navigation. The naive approach — one root `<router-outlet>` at the top level — re-renders the entire page including the sidebar on every route change. That flicker and state reset is a bad user experience.

The fix is a **shell architecture**: the authenticated layout (`AppShellComponent`) is itself a route component with its own `<router-outlet>` inside it. The sidebar and header live *outside* the outlet, so they are never destroyed when child routes change. Only the content area swaps.

```
AppShellComponent (persistent — never destroyed)
├── SidebarComponent    ← always alive
├── HeaderComponent     ← always alive
└── <router-outlet>     ← only this swaps on navigation
      ├── DashboardComponent
      ├── ProfilerComponent
      └── ... (all app pages)
```

### Lazy Loading

Every page in the app is lazy-loaded — Angular only downloads the code for a page when the user actually navigates to it. The initial bundle only contains the shell and routing logic. Each agent page, the dashboard, the landing page — all separate chunks that load on demand.

Why it matters: a user who only ever uses the Thumbnail Agent never downloads the code for the Channel Growth Agent. Faster loads, better performance.

### Design Tokens via CSS Custom Properties

All colors, spacing, typography, and animation durations are defined as CSS custom properties (variables) in `_tokens.scss`:

```css
--accent: #7c6cfa;
--bg-primary: #0a0a0f;
--transition: 150ms ease-out;
```

Why custom properties instead of SCSS variables? SCSS variables are compiled away at build time — they don't exist in the browser. CSS custom properties live in the browser, which means they can be overridden at runtime. This is how theme switching (light/dark mode, custom brand themes per creator) will be implemented later without a full rebuild.

### Agent Status as Shared Signals

All six AI agents need to communicate their current state (idle, running, complete, error) to the sidebar — which shows a live status pip next to each agent. Rather than passing this through component inputs (which would require the shell to know about every agent's internal state), I built an `AgentStatusService` as a root-level singleton using Angular Signals.

Any agent component calls `agentStatusService.setStatus('profiler', 'running')`. The sidebar reads `agentStatusService.state()` reactively. No event emitters, no prop drilling, no shared modules needed.

### The Personality Profiler as the Core Moat

The Personality Profiler isn't just one of six features — it's the product's central nervous system. Every other agent references the `CreatorDNA` profile it builds. Without it, you get generic AI output. With it, you get output that sounds like a specific person.

This is deliberate. It's the hardest thing to copy because the value compounds over time — the more footage you feed it, the more accurate the profile becomes.

---

## Build Log

### Session 1 — Project Setup

**What I did:**
- Cleared the old project from the repo (was a Python/FastAPI prototype — wrong stack)
- Scaffolded the new monorepo structure: `frontend/`, `backend/`, `docker-compose.yml`
- Initialized Angular app with routing and SCSS
- Set up Express + TypeScript backend with `@anthropic-ai/sdk`
- Created stub files for all 6 AI agents
- Wired up the first working API route: `POST /api/personality/analyze`

**What I learned:**
- `dotenv.config()` in Node.js loads environment variables from a `.env` file, but the path is relative to the working directory when the process starts — not where the file is in the source code. If your `.env` is in the project root but you run the server from `backend/`, you need `dotenv.config({ path: '../.env' })`.
- In CommonJS (which TypeScript compiles to), `import` statements are hoisted — they all run before any other code, including `dotenv.config()`. This means if you instantiate a class at module level that reads `process.env`, it runs before dotenv has loaded the variables. The fix: instantiate inside the function that actually needs it.
- `npx ng serve` vs `ng serve`: `npx` runs the local version of a CLI tool from `node_modules`. Without it, your shell looks for a globally installed version, which may not exist or may be a different version.

**First working API call:**

Sent this transcript to the Personality Profiler:
> *"okay chat so I just died to the same mob three times, im so bad at this game lol, anyway lets keep exploring"*

Got back:
```json
{
  "creatorType": "chaotic player",
  "humorStyle": "Self-deprecating and casual, laughing off failures to keep the mood light",
  "pacePreference": "balanced",
  "voicePatterns": [
    "okay chat so...",
    "im so bad at this game lol",
    "anyway lets keep...",
    "self-deprecating death commentary",
    "casual stream-of-consciousness narration"
  ]
}
```

That's a real AI agent reading creator behavior from raw text and classifying it. That's the core of the product working on day one.

---

### Session 2 — Frontend Shell & Routing

**What I did:**
- Built the full Angular app shell: persistent sidebar, header, and nested router outlet
- Set up all 16 routes with lazy loading
- Designed the full token system (colors, typography, spacing) as CSS custom properties
- Built the `AgentStatusService` using Angular Signals
- Created all 6 agent page stubs + dashboard, projects, settings, landing, auth pages
- Wrote custom SVG icons for every sidebar nav item — no icon library dependency

**What I learned:**
- **Standalone components** in Angular declare their own `imports` array. If you use a directive in a template (like `NgTemplateOutlet`, `RouterLink`, `NgClass`), it must be explicitly imported in that component's `imports` array. There's no global "module" that makes things available. This is verbose but it makes every component self-documenting.
- **`NgTemplateOutlet`** is how you reuse a template block (`<ng-template>`) in multiple places in the same component. I used it to define SVG icon paths once and render them for each nav item rather than duplicating the SVG block 9 times.
- **Lazy loading** in Angular is done by using `loadComponent` in the route definition with a dynamic `import()`. Angular's build system sees this and automatically splits that component into its own chunk. The build output shows exactly what loaded lazily and how big each chunk is.
- **CSS custom properties vs SCSS variables**: SCSS variables (`$color: red`) are compiled away — the browser never sees them. CSS custom properties (`--color: red`) live in the browser and can be changed at runtime via JavaScript. Always use custom properties for design tokens if you want runtime theming.

---

*More sessions to be added as the project grows.*
