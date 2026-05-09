/**
 * tiny-csv — zero-dependency CSV parser/writer.
 */

const DEFAULT_OPTIONS = { delimiter: ',' };

/**
 * Parse CSV text into an array of rows.
 * @param {string} text  CSV input
 * @param {{ delimiter?: string }} [options]  defaults to comma
 * @returns {string[][]}
 */
export function parse(text, options = {}) {
  const { delimiter } = { ...DEFAULT_OPTIONS, ...options };
  return text
    .split('\n')
    .filter((line) => line.length > 0)
    .map((line) => line.split(delimiter));
}

export function stringify(rows, options = {}) {
  const { delimiter } = { ...DEFAULT_OPTIONS, ...options };
  return rows.map((row) => row.join(delimiter)).join('\n') + '\n';
}
