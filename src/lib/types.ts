export type NoteColor = "green" | "sky" | "amber" | "violet" | "red";

export interface Note {
  id: string;
  title: string;
  body: string;
  color: NoteColor;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NoteInput {
  title: string;
  body: string;
  color: NoteColor;
}

export type NotePatch = Partial<Pick<Note, "title" | "body" | "color" | "pinned">>;

export interface AppUser {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
}
