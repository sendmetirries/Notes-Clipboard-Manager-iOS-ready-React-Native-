/**
 * EncryptionService
 * Simulate end-to-end encryption for notes/clipboard.
 */
const key = "secret-key";

const EncryptionService = {
  encrypt(text) {
    // Simple base64 + key mock
    return btoa(unescape(encodeURIComponent(text + key)));
  },
  decrypt(text) {
    try {
      const decoded = decodeURIComponent(escape(atob(text)));
      return decoded.replace(key, "");
    } catch {
      return "";
    }
  }
};

export default EncryptionService;