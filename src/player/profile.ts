export interface SaveData {
  playerName: string;
  level: number;
  xp: number;
  completedChallenges: string[]; // challenge ids
  currentChapter: number;
}

export const XP_PER_LEVEL = 100;

export function xpForNextLevel(level: number): number {
  return level * XP_PER_LEVEL;
}

export function levelFromXp(xp: number): number {
  let level = 1;
  let required = 0;
  while (xp >= required + xpForNextLevel(level)) {
    required += xpForNextLevel(level);
    level++;
  }
  return level;
}

export function xpToNextLevel(xp: number): number {
  const level = levelFromXp(xp);
  let accumulated = 0;
  for (let l = 1; l < level; l++) {
    accumulated += xpForNextLevel(l);
  }
  return xpForNextLevel(level) - (xp - accumulated);
}
