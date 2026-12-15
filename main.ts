// Writes one funny line about deploying on a Friday to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(dir + '/entry.txt', "It's 4:59 p.m. Friday: the deploy button is warm, and the rollback button is already humming.");
