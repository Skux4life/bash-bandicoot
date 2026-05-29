import fs from 'fs';
import path from 'path';
import os from 'os';
import type { SaveData } from './profile.js';

const CONFIG_DIR = path.join(os.homedir(), '.config', 'bash-bandicoot');
const SAVE_FILE = path.join(CONFIG_DIR, 'save.json');

export const DEFAULT_SAVE: SaveData = {
  playerName: 'Bash',
  level: 1,
  xp: 0,
  completedChallenges: [],
  currentChapter: 1,
};

export function loadSave(): SaveData {
  if (!fs.existsSync(SAVE_FILE)) {
    return { ...DEFAULT_SAVE };
  }
  try {
    const raw = fs.readFileSync(SAVE_FILE, 'utf-8');
    return JSON.parse(raw) as SaveData;
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function writeSave(data: SaveData): void {
  fs.mkdirSync(CONFIG_DIR, { recursive: true });
  fs.writeFileSync(SAVE_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export function resetSave(): void {
  if (fs.existsSync(SAVE_FILE)) {
    fs.unlinkSync(SAVE_FILE);
  }
}
