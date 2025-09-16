/**
 * formatDate
 * Formats a date as readable string.
 */
export default function formatDate(date) {
  if (!date) return "";
  const d = new Date(date);
  return `${d.toLocaleDateString()} ${d.toLocaleTimeString().slice(0,5)}`;
}