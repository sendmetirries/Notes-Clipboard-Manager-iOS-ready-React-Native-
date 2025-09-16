import NotesController from "../controllers/NotesController";
import Note from "../models/Note";

const mockStore = {
  addNote: jest.fn(),
  updateNote: jest.fn(),
  deleteNote: jest.fn(),
  pinNote: jest.fn(),
  starNote: jest.fn(),
  getNoteById: jest.fn(),
  listNotes: jest.fn(() => [new Note({ title: "Test" })]),
};

test("NotesController creates and updates notes", () => {
  const controller = new NotesController(mockStore);
  const noteData = { title: "Hello", content: "World" };
  controller.createNote(noteData);
  expect(mockStore.addNote).toHaveBeenCalled();
  controller.updateNote({ ...noteData, id: "note-1" });
  expect(mockStore.updateNote).toHaveBeenCalled();
});