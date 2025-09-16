export default class Settings {
  constructor({
    theme = "light",
    font = "System",
    language = "en",
    biometricLock = false,
    syncProviders = [],
    notifications = true,
    shortcutEnabled = true,
    offlineMode = true,
  }) {
    this.theme = theme;
    this.font = font;
    this.language = language;
    this.biometricLock = biometricLock;
    this.syncProviders = syncProviders;
    this.notifications = notifications;
    this.shortcutEnabled = shortcutEnabled;
    this.offlineMode = offlineMode;
  }
}