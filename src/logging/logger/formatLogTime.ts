/** HH:MM:SS.mmm for on-screen timestamps. */
export function formatLogTime(timestamp: number): string {
  const d = new Date(timestamp);
  const pad = (n: number, width = 2) => String(n).padStart(width, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`;
}
