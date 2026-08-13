import { beforeEach, describe, expect, it } from "vitest";
import {
  demoCreateNote,
  demoDeleteNote,
  demoEnsureUser,
  demoGetUser,
  demoListNotes,
  demoSignOut,
  demoUpdateNote,
} from "./demo-store";
import { storageRemove } from "./storage";

describe("demo store (notes + session)", () => {
  beforeEach(() => {
    storageRemove("firenotes.demo.session");
  });

  it("creates a demo user with seeded notes on first access", () => {
    const user = demoEnsureUser();
    expect(user.uid).toBe("demo-user");
    expect(demoGetUser()).not.toBeNull();
    const notes = demoListNotes();
    expect(notes.length).toBeGreaterThan(0);
  });

  it("creates, updates and deletes notes", () => {
    demoEnsureUser();
    const created = demoCreateNote({ title: "Buy groceries", body: "Milk, eggs", color: "green" });
    expect(created.title).toBe("Buy groceries");

    const updated = demoUpdateNote(created.id, { title: "Buy groceries + bread", pinned: true });
    expect(updated?.title).toBe("Buy groceries + bread");
    expect(updated?.pinned).toBe(true);

    expect(demoDeleteNote(created.id)).toBe(true);
    expect(demoDeleteNote(created.id)).toBe(false);
    expect(demoListNotes().find((n) => n.id === created.id)).toBeUndefined();
  });

  it("sorts pinned notes first", () => {
    demoEnsureUser();
    const a = demoCreateNote({ title: "A", body: "", color: "green" });
    demoCreateNote({ title: "B", body: "", color: "sky" });
    demoUpdateNote(a.id, { pinned: true });
    const list = demoListNotes();
    const aIdx = list.findIndex((n) => n.title === "A");
    const bIdx = list.findIndex((n) => n.title === "B");
    expect(aIdx).toBeLessThan(bIdx);
    expect(list[aIdx].pinned).toBe(true);
  });

  it("signs out clearing the session", () => {
    demoEnsureUser();
    demoSignOut();
    expect(demoGetUser()).toBeNull();
    expect(demoListNotes()).toEqual([]);
  });
});
