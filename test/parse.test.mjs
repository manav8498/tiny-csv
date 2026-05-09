import { parse, stringify } from '../src/index.js';
import assert from 'node:assert/strict';

// Default (comma)
assert.deepEqual(parse('a,b\n1,2\n3,4'), [['a','b'], ['1','2'], ['3','4']]);
console.log('✓ default comma delimiter');

// Custom delimiter — semicolon
assert.deepEqual(
  parse('a;b\n1;2', { delimiter: ';' }),
  [['a','b'], ['1','2']]
);
console.log('✓ semicolon delimiter');

// Custom delimiter — tab
assert.deepEqual(
  parse('a\tb\n1\t2', { delimiter: '\t' }),
  [['a','b'], ['1','2']]
);
console.log('✓ tab delimiter');

// stringify also respects delimiter
assert.equal(stringify([['x','y'], ['1','2']], { delimiter: ';' }), 'x;y\n1;2\n');
console.log('✓ stringify with custom delimiter');
