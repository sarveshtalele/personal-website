#!/usr/bin/env node
/**
 * Copies KaTeX's stylesheet and fonts into public/vendor/katex/ so articles
 * that contain math can load them on demand (other pages never pay for them).
 */
import { cpSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const src = dirname(require.resolve('katex/dist/katex.min.css'));
const out = join(import.meta.dirname, '..', 'public', 'vendor', 'katex');
mkdirSync(out, { recursive: true });
cpSync(join(src, 'katex.min.css'), join(out, 'katex.min.css'));
cpSync(join(src, 'fonts'), join(out, 'fonts'), { recursive: true });
console.log('✔ KaTeX copied to public/vendor/katex (loaded only by articles with math)');
