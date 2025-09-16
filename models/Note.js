export default class Note {
  constructor({
    id,
    title = "",
    content = "",
    tags = [],
    checklist = [],
    reminder = null,
    starred = false,
    pinned = false,
    createdAt = new Date(),
    updatedAt = new Date(),
    encrypted = false,
    language = "en",
  }) {
    this.id = id || `note-${Date.now()}`;
    this.title = title;
    this.content = content;
    this.tags = tags;
    this.checklist = checklist;
    this.reminder = reminder;
    this.starred = starred;
    this.pinned = pinned;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.encrypted = encrypted;
    this.language = language;
  }
}