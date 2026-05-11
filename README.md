# tiny-csv

A small zero-dependency CSV parser and writer for Node.js. Designed to be fast,
predictable, and easy to drop into scripts without pulling in a 50 KB
dependency tree.

## Install

```bash
npm install tiny-csv
```

## Usage

```js
import { parse, stringify } from 'tiny-csv';

const rows = parse('a,b,c\n1,2,3\n4,5,6');
// → [['a','b','c'], ['1','2','3'], ['4','5','6']]

const semicolonRows = parse('a;b;c\n1;2;3', { delimiter: ';' });
// → [['a','b','c'], ['1','2','3']]

const csv = stringify([['name','age'], ['ada',36], ['linus',54]]);
// → 'name,age\nada,36\nlinus,54\n'
```

## Bounties

Open issues with the `bounty` label have a USDC payout attached. See
[`bounties.json`](./bounties.json) for amounts. Validus reviews any PR that
closes a bountied issue and signs the payout autonomously.

## License

Apache-2.0
