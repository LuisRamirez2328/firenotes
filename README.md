# FireNotes

A full-stack notes app built with **Next.js**, **Firebase Authentication** and **Cloud Firestore** — no backend code to maintain. Ships with a zero-config **demo mode** so you can try it without creating a Firebase project.

![CI](https://github.com/LuisRamirez2328/firenotes/actions/workflows/ci.yml/badge.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)

## Features

- **Google sign-in** via Firebase Authentication, with a reactive session (`onAuthStateChanged`).
- **Per-user notes** stored as NoSQL documents in Cloud Firestore (`users/{uid}/notes`).
- **CRUD + pinning**: create, edit inline, delete and pin notes with color accents.
- **Next.js App Router**: static server-rendered landing/login pages, client-rendered dashboard.
- **Demo mode**: when Firebase credentials are absent, notes are stored in the browser with sample content — no setup required.
- **CI pipeline**: lint, tests (Vitest) and production build on every push.

## Tech stack

| Layer   | Tools                                      |
| ------- | ------------------------------------------ |
| Front   | Next.js 16 (App Router), React 19, Tailwind CSS 4 |
| Backend | Firebase Auth + Cloud Firestore (NoSQL, realtime) |
| Testing | Vitest                                     |
| Infra   | GitHub Actions, deploy-ready for Vercel    |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Without a `.env.local`, the app runs in **demo mode**:

- `/app` auto-creates a demo user with sample notes.
- Notes persist in `localStorage` and reset on sign-out.

### Connect a real Firebase project

1. Create a project at https://console.firebase.google.com.
2. Add a **Web app** and copy its config.
3. Enable **Authentication → Sign-in method → Google**.
4. Create a **Firestore** database.
5. Save the config in `.env.local` (see `.env.example`).
6. Deploy Firestore rules allowing `read/write` only for the owner:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

## Scripts

| Script        | Description                     |
| ------------- | ------------------------------- |
| `npm run dev` | Start the dev server            |
| `npm run build` | Production build              |
| `npm start`   | Serve the production build      |
| `npm run lint`| ESLint                          |
| `npm test`    | Vitest (demo store unit tests)  |

## Project structure

```
firenotes/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Landing (server component)
│   │   ├── login/page.tsx     # Sign-in page
│   │   └── app/page.tsx       # Protected notes dashboard
│   ├── components/            # LoginForm, NotesDashboard, NoteCard, NoteForm
│   └── lib/
│       ├── config.ts          # Demo-mode detection from env
│       ├── firebase.ts        # Firebase app/auth/db init
│       ├── notes-service.ts   # Firestore OR localStorage (demo)
│       ├── demo-store.ts      # localStorage-backed notes + session
│       └── auth-context.tsx   # AuthProvider + useAuth
└── .github/workflows/ci.yml   # Lint, test, build
```

## Demo vs. production

| Concern        | Demo mode                              | Firebase mode                            |
| -------------- | -------------------------------------- | ---------------------------------------- |
| Auth           | Instant demo user                      | Google sign-in popup                     |
| Storage        | `localStorage`                         | Cloud Firestore per user                 |
| Requirements   | None                                   | `.env.local` + Firebase project + rules  |

## License

MIT
