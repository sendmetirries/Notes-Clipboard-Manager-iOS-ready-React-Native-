import Clipboard from "../models/Clipboard";
import EncryptionService from "../services/EncryptionService";
import detectSensitiveData from "../utils/detectSensitiveData";

class ClipboardController {
  constructor(store) {
    this.store = store;
  }

  addEntry(data) {
    const entry = new Clipboard(data);
    if (detectSensitiveData(entry.text)) {
      entry.encrypted = true;
      entry.text = EncryptionService.encrypt(entry.text);
    }
    this.store.addEntry(entry);
    return entry;
  }

  deleteEntry(id) {
    this.store.deleteEntry(id);
  }

  listEntries() {
    return this.store.listEntries();
  }
}

export default ClipboardController;