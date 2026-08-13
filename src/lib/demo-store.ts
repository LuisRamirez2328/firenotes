import { storageGet, storageRemove, storageSet } from "./storage";
import type { AppUser, Note, NoteColor, NoteInput, NotePatch } from "./types";

const SESSION_KEY = "firenotes.demo.session";
const DEMO_UID = "demo-user";

interface DemoSession {
  user: AppUser;
  notes: Note[];
}

const SAMPLE_NOTES: Array<{ title: string; body: string; color: NoteColor; pinned: boolean }> = [
  {
    title: "Welcome to FireNotes",
    body: "This is demo mode — notes are stored in your browser. Add your Firebase config to persist them in Cloud Firestore.",
    color: "green",
    pinned: true,
  },
  {
    title: "Next.js App Router",
    body: "Server components render the landing page; the authenticated dashboard runs on client components with App Router routes.",
    color: "sky",
    pinned: false,
  },
  {
    title: "Firebase Auth",
    body: "Google sign-in via signInWithPopup, tracked reactively with onAuthStateChanged.",
    color: "amber",
    pinned: false,
  },
  {
    title: "Cloud Firestore",
    body: "Notes live per user under users/{uid}/notes — a NoSQL document collection.",
    color: "violet",
    pinned: false,
  },
];

function readSession(): DemoSession | null {
  const raw = storageGet(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DemoSession;
  } catch {
    return null;
  }
}

function writeSession(session: DemoSession): void {
  storageSet(SESSION_KEY, JSON.stringify(session));
}

function nowIso(): string {
  return new Date().toISOString();
}

function nextId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function demoGetUser(): AppUser | null {
  return readSession()?.user ?? null;
}

export function demoEnsureUser(): AppUser {
  const existing = readSession();
  if (existing) return existing.user;
  const user: AppUser = {
    uid: DEMO_UID,
    displayName: "Demo User",
    email: "demo@firenotes.dev",
    photoURL: "",
  };
  const notes: Note[] = SAMPLE_NOTES.map((n) => ({
    id: nextId(),
    title: n.title,
    body: n.body,
    color: n.color,
    pinned: n.pinned,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }));
  writeSession({ user, notes });
  return user;
}

export function demoSignOut(): void {
  storageRemove(SESSION_KEY);
}

export function demoListNotes(): Note[] {
  const session = readSession();
  if (!session) return [];
  return [...session.notes].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function demoCreateNote(input: NoteInput): Note {
  const session = readSession();
  if (!session) throw new Error("No active demo session");
  const note: Note = {
    id: nextId(),
    title: input.title.trim(),
    body: input.body.trim(),
    color: input.color,
    pinned: false,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  session.notes.push(note);
  writeSession(session);
  return note;
}

export function demoUpdateNote(id: string, patch: NotePatch): Note | null {
  const session = readSession();
  if (!session) return null;
  const idx = session.notes.findIndex((n) => n.id === id);
  if (idx === -1) return null;
  const updated: Note = { ...session.notes[idx], ...patch, updatedAt: nowIso() };
  session.notes[idx] = updated;
  writeSession(session);
  return updated;
}

export function demoDeleteNote(id: string): boolean {
  const session = readSession();
  if (!session) return false;
  const next = session.notes.filter((n) => n.id !== id);
  if (next.length === session.notes.length) return false;
  session.notes = next;
  writeSession(session);
  return true;
}
