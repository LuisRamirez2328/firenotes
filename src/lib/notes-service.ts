import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db, isDemoMode } from "./firebase";
import {
  demoCreateNote,
  demoDeleteNote,
  demoListNotes,
  demoUpdateNote,
} from "./demo-store";
import type { Note, NoteColor, NoteInput, NotePatch } from "./types";

interface FirestoreNote {
  title: string;
  body: string;
  color: NoteColor;
  pinned: boolean;
  createdAt: Date;
  updatedAt: Date;
}

function toNote(id: string, data: FirestoreNote): Note {
  return {
    id,
    title: data.title,
    body: data.body,
    color: data.color,
    pinned: data.pinned,
    createdAt: data.createdAt.toISOString(),
    updatedAt: data.updatedAt.toISOString(),
  };
}

function requireDb() {
  if (isDemoMode || !db) throw new Error("Firestore is not configured");
  return db;
}

export async function listNotes(uid: string): Promise<Note[]> {
  if (isDemoMode) return demoListNotes();
  const database = requireDb();
  const ref = collection(database, "users", uid, "notes");
  const q = query(ref, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => toNote(d.id, d.data() as FirestoreNote));
}

export async function createNote(uid: string, input: NoteInput): Promise<Note> {
  if (isDemoMode) return demoCreateNote(input);
  const database = requireDb();
  const ref = collection(database, "users", uid, "notes");
  const now = serverTimestamp();
  const docRef = await addDoc(ref, {
    title: input.title.trim(),
    body: input.body.trim(),
    color: input.color,
    pinned: false,
    createdAt: now,
    updatedAt: now,
  });
  return {
    id: docRef.id,
    title: input.title.trim(),
    body: input.body.trim(),
    color: input.color,
    pinned: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function updateNote(uid: string, id: string, patch: NotePatch): Promise<Note | null> {
  if (isDemoMode) return demoUpdateNote(id, patch);
  const database = requireDb();
  const ref = doc(database, "users", uid, "notes", id);
  await updateDoc(ref, { ...patch, updatedAt: serverTimestamp() });
  return { ...(patch as Note), id, updatedAt: new Date().toISOString() };
}

export async function deleteNote(uid: string, id: string): Promise<boolean> {
  if (isDemoMode) return demoDeleteNote(id);
  const database = requireDb();
  await deleteDoc(doc(database, "users", uid, "notes", id));
  return true;
}
