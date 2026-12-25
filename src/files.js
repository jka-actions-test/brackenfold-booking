import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

const folder = resolve(import.meta.dirname, '../files');

export async function openFile(name) {
  const path = resolve(folder, String(name ?? ''));
  if (path !== folder && !path.startsWith(folder + sep)) {
    throw new Error('Invalid file path');
  }
  return await readFile(path, { encoding: 'utf8' });
}
