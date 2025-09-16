/**
 * SettingsController
 * Handles updating and retrieving user settings.
 */
import Settings from "../models/Settings";

class SettingsController {
  constructor(store) {
    this.store = store; // settingsStore instance
  }

  updateSettings(data) {
    this.store.updateSettings(new Settings(data));
  }

  getSettings() {
    return this.store.getSettings();
  }
}

export default SettingsController;