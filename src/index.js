/**
 * tiny-csv — zero-dependency CSV parser/writer.
 */

export function parse(text) {
  return text
    .split('\n')
    .filter((line) => line.length > 0)
    .map((line) => line.split(','));
}

export function stringify(rows) {
  return rows.map((row) => row.join(',')).join('\n') + '\n';
}
