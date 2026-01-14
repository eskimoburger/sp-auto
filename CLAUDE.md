# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Thai automotive repair shop management system** built with React + TypeScript + Vite. The app tracks vehicle repair jobs through a multi-stage workflow (Claim/เคลม → Repair/ซ่อม → Billing/เบิก). It's a client-side application with localStorage persistence.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production (TypeScript compile + Vite bundle)
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Architecture

### Application Structure
- **`App.tsx`**: Central routing and state management hub. Contains:
  - Authentication state (localStorage-backed)
  - Jobs state (localStorage-backed)
  - Route definitions with nested routes for protected layout
  - Core business logic handlers (`handleCreateJob`, `handleUpdateStep`)
  - Wrapper components for injecting data into routed pages

- **`Type.ts`**: Shared TypeScript types
  - `StepStatus`: "pending" | "processing" | "completed" | "skipped"
  - `PaymentType`: "Insurance" | "Cash"
  - `Step`, `Stage`, `JobFormData`, `Job` interfaces

- **`data.ts`**: Static data definitions
  - `INITIAL_STAGES`: Template for the 3-stage workflow (claim/repair/billing)
  - `MOCK_JOBS`: Sample job data for development

### Key Components by Page
- **`Dashboard.tsx`**: Job listing table with search/filter UI
- **`CreateJobForm.tsx`**: New job entry form (extends `JobFormData`)
- **`JobDetailPage.tsx`**: Single job detail view with stage progress
- **`StationPage.tsx`**: Station workflow for updating step statuses
- **`Sidebar.tsx`**: Navigation with collapse state
- **`Login.tsx`**: Simple authentication (sets localStorage flag)
- **`SharedComponents.tsx`**: Reusable `FormInput` and `InfoItem` components

### Routing Structure
```
/login              → Login page (redirects to / if authenticated)
/                   → Dashboard (job list)
/create             → Create new job form
/job/:jobId         → Job detail view
/station/:jobId     → Station workflow for step updates
/stations           → Sidebar link (same as dashboard for now)
```

### State Management Pattern
- No external state library
- All state lives in `App.tsx` and is passed down via props
- Wrapper components (`JobDetailWrapper`, `StationWrapper`) bridge routing and data
- localStorage is used for persistence (synchronized via `useEffect`)

### Styling
- **Tailwind CSS v4** via `@tailwindcss/vite` plugin
- Utility-first approach with custom config in `vite.config.ts`
- Thai language UI throughout

### Build System
- **Vite** with `rolldown-vite` override (faster bundler)
- React via `@vitejs/plugin-react` (Babel for Fast Refresh)
- TypeScript project references (`tsconfig.json` points to `tsconfig.app.json` and `tsconfig.node.json`)

## Important Conventions

### File Naming
- Components: PascalCase (`Dashboard.tsx`, `JobDetailPage.tsx`)
- Data/types: camelCase (`Type.ts`, `data.ts`)

### Language
- All UI text is in **Thai**
- Dates formatted with `toLocaleDateString("th-TH")` and timestamps with `toLocaleString("th-TH", ...)`

### Step Status Updates
When updating a step via `handleUpdateStep`:
1. Updates step status, employee, and timestamp
2. Auto-unlocks next stage when all steps in current stage are done
3. Auto-advances `currentStageIndex`
4. Sets `isFinished: true` when final stage completes

### Stage Progression
- Stages are locked/unlocked via `isLocked` property
- Only current stage is editable; others are locked or completed
- Stage completion (`isCompleted`) is auto-calculated from step statuses
