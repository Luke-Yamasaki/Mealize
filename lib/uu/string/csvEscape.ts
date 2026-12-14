/**
 * Escape a value for a CSV field (RFC-style).
 *
 * Wraps in quotes when the value contains comma, quote, or newline; doubles quotes.
 *
 * @param value - Field value.
 * @returns Escaped field string (without surrounding delimiter commas).
 *
 * @example
 * ```ts
 * csvEscape('say "hi"'); // "\"say \"\"hi\"\"\""
 * csvEscape("plain"); // "plain"
 * ```
 */
export function csvEscape(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
