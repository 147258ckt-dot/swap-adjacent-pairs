import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const input = process.env.MAKEFUN_INPUT_DIR || '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const file = readdirSync(input)[0];
writeFileSync(output + '/' + file.replace('.in', '.out'), readFileSync(input + '/' + file, 'utf8').replace(/([^\n])([^\n])/ug, '$2$1'));
