"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, LogOut, NotebookPen, AlertTriangle } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import {
  createNote,
  deleteNote,
  listNotes,
  updateNote,
} from "@/lib/notes-service";
import type { Note, NoteInput, NotePatch } from "@/lib/types";
import { NoteCard } from "./NoteCard";
import { NoteForm } from "./NoteForm";

export function NotesDashboard() {
  const { user, loading, isDemo, signInDemo, signOut } = useAuth();
  const router = useRouter();

  const [notes, setNotes] = useState<Note[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (loading) return;
    if (isDemo) {
      if (!user) void signInDemo();
      return;
    }
    if (!user) {
      router.push("/login");
    }
  }, [loading, user, isDemo, signInDemo, router]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    listNotes(user.uid)
      .then((data) => {
        if (active) {
          setNotes(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Failed to load notes");
      })
      .finally(() => {
        if (active) setDataLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  async function handleCreate(input: NoteInput) {
    if (!user) return;
    setSubmitting(true);
    setError(null);
    try {
      const note = await createNote(user.uid, input);
      setNotes((prev) => [note, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create note");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpdate(id: string, patch: NotePatch) {
    if (!user) return;
    try {
      const updated = await updateNote(user.uid, id, patch);
      if (updated) {
        setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update note");
    }
  }

  async function handleDelete(id: string) {
    if (!user) return;
    try {
      await deleteNote(user.uid, id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete note");
    }
  }

  if (loading || (isDemo && !user)) {
    return (
      <div className="flex min-h-screen items-center justify-center gap-3 text-[#a3a3a3]">
        <Loader2 className="size-5 animate-spin text-[#22c55e]" />
        <span className="font-mono text-sm">checking session...</span>
      </div>
    );
  }

  if (!user) return null;

  const sorted = [...notes].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.createdAt.localeCompare(a.createdAt);
  });

  return (
    <div className="dev-bg-animated min-h-screen">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <NotebookPen className="size-8 text-[#22c55e]" />
            <div>
              <h1 className="font-mono text-2xl font-bold tracking-tight">
                Fire<span className="text-[#22c55e]">Notes</span>
              </h1>
              <p className="font-mono text-xs text-[#737373]">
                $ firestore.collection(&quot;notes&quot;) — {isDemo ? "demo mode" : "live"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-full bg-[#22c55e]/10 text-sm font-semibold text-[#22c55e] ring-1 ring-[#22c55e]/30">
                {user.displayName.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-[#fafafa]">{user.displayName}</p>
                <p className="font-mono text-xs text-[#737373]">{user.email}</p>
              </div>
            </div>
            <button onClick={signOut} className="btn-outline px-4 py-2 text-xs">
              <LogOut className="size-4" /> Sign out
            </button>
          </div>
        </header>

        {error && (
          <div className="mb-6 flex items-center gap-3 rounded-lg border border-[#f87171]/30 bg-[#f87171]/5 px-4 py-3">
            <AlertTriangle className="size-5 shrink-0 text-[#f87171]" />
            <p className="font-mono text-sm text-[#fca5a5]">{error}</p>
          </div>
        )}

        <main className="space-y-8">
          <NoteForm submitLabel="Create note" submitting={submitting} onSubmit={handleCreate} />

          <div>
            <p className="mb-4 font-mono text-xs text-[#737373]">
              {"//"} {sorted.length} note{sorted.length === 1 ? "" : "s"} tracked
            </p>
            {dataLoading ? (
              <div className="dev-card flex items-center justify-center gap-3 p-10 text-[#a3a3a3]">
                <Loader2 className="size-5 animate-spin text-[#22c55e]" />
                <span className="font-mono text-sm">loading notes...</span>
              </div>
            ) : sorted.length === 0 ? (
              <div className="dev-card p-10 text-center">
                <p className="font-mono text-sm text-[#737373]">No notes yet — create your first one above.</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {sorted.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        </main>

        <footer className="mt-12 border-t border-[#262626] pt-6 text-center">
          <p className="font-mono text-xs text-[#525252]">
            {"// FireNotes — Next.js · React · Firebase Auth · Cloud Firestore · Tailwind"}
          </p>
        </footer>
      </div>
    </div>
  );
}
