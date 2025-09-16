import Note from "../models/Note";

test("Note model initializes correctly", () => {
  const note = new Note({ title: "Test", content: "Content", tags: ["tag1"] });
  expect(note.title).toBe("Test");
  expect(note.tags).toContain("tag1");
  expect(note.id).toMatch(/note-/);
  expect(note.createdAt).toBeInstanceOf(Date);
  expect(note.updatedAt).toBeInstanceOf(Date);
});