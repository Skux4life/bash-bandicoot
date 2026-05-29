import { loadSave } from '../player/store.js';
import { printStatus } from '../ui/display.js';

export function commandStatus(): void {
  const save = loadSave();
  printStatus(save.playerName, save.xp, save.currentChapter);
}
