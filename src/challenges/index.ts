import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';
import type { Challenge } from './types.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHALLENGES_DIR = path.resolve(__dirname, '../../challenges');

let _cache: Challenge[] | null = null;

export function loadChallenges(): Challenge[] {
  if (_cache) return _cache;

  const files = fs.readdirSync(CHALLENGES_DIR).filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'));
  _cache = files
    .map((f) => yaml.load(fs.readFileSync(path.join(CHALLENGES_DIR, f), 'utf-8')) as Challenge)
    .sort((a, b) => a.chapter - b.chapter || a.id.localeCompare(b.id));

  return _cache;
}

export function getChallengesForChapter(chapter: number): Challenge[] {
  return loadChallenges().filter((c) => c.chapter === chapter);
}

export function getChallengeById(id: string): Challenge | undefined {
  return loadChallenges().find((c) => c.id === id);
}
