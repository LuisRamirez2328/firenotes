"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Plus } from "lucide-react";
import { NOTE_COLORS, NOTE_COLOR_STYLES } from "@/lib/colors";
import type { NoteColor, NoteInput } from "@/lib/types";

interface NoteFormProps {
  initial?: { title: string; body: string; color: NoteColor };
  submitting?: boolean;
  submitLabel: string;
  onSubmit: (input: NoteInput) => void;
  onCancel?: () => void;
}

export function NoteForm({ initial, submitting, submitLabel, onSubmit, onCancel }: NoteFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [color, setColor] = useState<NoteColor>(initial?.color ?? "green");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title: title.trim(), body: body.trim(), color });
  }

  return (
    <form onSubmit={handleSubmit} className="dev-card p-6 space-y-4">
      <div className="space-y-2">
        <label htmlFor="note-title" className="block font-mono text-xs text-[#a3a3a3]">
          title
        </label>
        <input
          id="note-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Deploy to Vercel"
          className="w-full rounded-lg border border-[#262626] bg-[#0a0a0a] px-4 py-3 text-sm text-[#fafafa] placeholder:text-[#525252] outline-none focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e]"
          required
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="note-body" className="block font-mono text-xs text-[#a3a3a3]">
          body <span className="text-[#525252]">(optional)</span>
        </label>
        <textarea
          id="note-body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={2}
          placeholder="Write something worth remembering..."
          className="w-full resize-none rounded-lg border border-[#262626] bg-[#0a0a0a] px-4 py-3 text-sm text-[#fafafa] placeholder:text-[#525252] outline-none focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e]"
        />
      </div>

      <div className="space-y-2">
        <span className="block font-mono text-xs text-[#a3a3a3]">color</span>
        <div className="flex gap-2">
          {NOTE_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Color ${c}`}
              onClick={() => setColor(c)}
              className={`h-7 w-7 rounded-full transition-transform ${
                NOTE_COLOR_STYLES[c].swatch
              } ${color === c ? "scale-110 ring-2 ring-[#fafafa] ring-offset-2 ring-offset-[#111]" : "opacity-70 hover:opacity-100"}`}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          disabled={submitting || !title.trim()}
          className="btn-neon flex-1 justify-center"
        >
          {submitting ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
          {submitting ? "Saving..." : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-outline">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
