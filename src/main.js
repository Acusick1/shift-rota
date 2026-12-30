import { readFileSync } from 'node:fs';
import { readWeek } from './input.js';
import { assign } from './assign.js';
import { printRota } from './print.js';

const path = process.argv[2];
if (!path) {
  console.error('usage: node src/main.js <week.json>');
  process.exit(2);
}

const { people, slots } = readWeek(JSON.parse(readFileSync(path, 'utf8')));
console.log(printRota(assign(people, slots), people));
