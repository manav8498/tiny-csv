import { parse, stringify } from '../src/index.js';
import assert from 'node:assert/strict';

const rows = parse('a,b\n1,2\n3,4');
assert.deepEqual(rows, [['a','b'], ['1','2'], ['3','4']]);

const semicolonRows = parse('a;b\n1;2\n3;4', { delimiter: ';' });
assert.deepEqual(semicolonRows, [['a','b'], ['1','2'], ['3','4']]);

const csv = stringify([['x','y'], ['1','2']]);
assert.equal(csv, 'x,y\n1,2\n');

console.log('✓ parse + stringify');
