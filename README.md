# GuruPintar — Portal Pembelajaran & Manajemen Kelas

**Academic project | Web application prototype**

GuruPintar is a learning and classroom-management prototype designed around teacher and student workflows. The project explores class management, QR-based attendance flows, assignments, quizzes, grading, learning materials, and schedules.

## Technology

- React
- TypeScript
- Vite
- Tailwind CSS

## Project structure

- `src/components/teacher/` — teacher-facing pages and classroom workflows
- `src/components/student/` — student-facing pages and learning workflows
- `src/components/modals/` — forms and dialog components
- `src/data/mockData.ts` — sample data used by the prototype
- `src/types.ts` — TypeScript type definitions

## Run locally

**Prerequisite:** Node.js and npm.

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Project status

This repository presents an academic prototype. Sample data and the current interface should not be treated as a production service or as a deployed school system.

## Security note

Do not commit `.env.local`, real API keys, passwords, access tokens, or private user data. The included `.env.example` contains placeholders only. Review any new environment file before publishing the repository.
