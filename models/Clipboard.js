export default class Clipboard {
  constructor({
    id,
    text = "",
    source = "manual",
    createdAt = new Date(),
    encrypted = false,
  }) {
    this.id = id || `clip-${Date.now()}`;
    this.text = text;
    this.source = source;
    this.createdAt = createdAt;
    this.encrypted = encrypted;
  }
}