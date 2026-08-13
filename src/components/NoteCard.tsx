"use client";

import { useState } from "react";
import { Pin, PinOff, Pencil, Trash2 } from "lucide-react";
import { NOTE_COLOR_STYLES } from "@/lib/colors";
import type { Note, NoteInput, NotePatch } from "@/lib/types";
import { NoteForm } from "./NoteForm";

interface NoteCardProps {
  note: Note;
  onUpdate: (id: string, patch: NotePatch) => void;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onUpdate, onDelete }: NoteCardProps) {
  const [editing, setEditing] = useState(false);
  const style = NOTE_COLOR_STYLES[note.color];

  if (editing) {
    return (
      <NoteForm
        initial={{ title: note.title, body: note.body, color: note.color }}
        submitLabel="Save note"
        onSubmit={(input: NoteInput) => {
          onUpdate(note.id, input);
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <article className={`dev-card flex h-full flex-col p-5 border ${style.border}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`size-2 rounded-full ${style.dot}`} />
          {note.pinned && <Pin className="size-3.5 text-[#fafafa]/60" />}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onUpdate(note.id, { pinned: !note.pinned })}
            aria-label={note.pinned ? "Unpin note" : "Pin note"}
            className="rounded-md p-1.5 text-[#737373] transition-colors hover:bg-[#1a1a1a] hover:text-[#fafafa]"
          >
            {note.pinned ? <PinOff className="size-4" /> : <Pin className="size-4" />}
          </button>
          <button
            onClick={() => setEditing(true)}
            aria-label="Edit note"
            className="rounded-md p-1.5 text-[#737373] transition-colors hover:bg-[#1a1a1a] hover:text-[#fafafa]"
          >
            <Pencil className="size-4" />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            aria-label="Delete note"
            className="rounded-md p-1.5 text-[#737373] transition-colors hover:bg-[#1a1a1a] hover:text-[#f87171]"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>
      <h3 className={`font-medium text-[#fafafa] ${note.title ? "" : "text-transparent"}`}>
        {note.title}
      </h3>
      {note.body && <p className="mt-1.5 text-sm leading-relaxed text-[#a3a3a3]">{note.body}</p>}
      <p className="mt-auto pt-4 font-mono text-[11px] text-[#525252]">
        updated: {new Date(note.updatedAt).toLocaleString()}
      </p>
    </article>
  );
}
