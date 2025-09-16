export default function detectSensitiveData(text) {
  if (!text) return false;
  return /(password|secret|ssn|card)/i.test(text);
}