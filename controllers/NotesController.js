import Note from "../models/Note";
import EncryptionService from "../services/EncryptionService";
import detectSensitiveData from "../utils/detectSensitiveData";

class NotesController {
  constructor(store) {
    this.store = store;
  }

  createNote(data) {
    const note = new Note(data);
    if (detectSensitiveData(note.content)) {
      note.encrypted = true;
      note.content = EncryptionService.encrypt(note.content);
    }
    this.store.addNote(note);
    return note;
  }

  updateNote(note) {
    if (detectSensitiveData(note.content)) {
      note.encrypted = true;
      note.content = EncryptionService.encrypt(note.content);
    }
    this.store.updateNote(note);
    return note;
  }

  deleteNote(id) {
    this.store.deleteNote(id);
  }

  pinNote(id) {
    this.store.pinNote(id);
  }

  starNote(id) {
    this.store.starNote(id);
  }

  getNoteById(id) {
    return this.store.getNoteById(id);
  }

  listNotes() {
    return this.store.listNotes();
  }
}

export default NotesController;