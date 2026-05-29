import chalk from 'chalk';
import type { Challenge } from '../challenges/types.js';
import type { ValidationResult } from '../engine/validator.js';
import { levelFromXp, xpToNextLevel } from '../player/profile.js';

export function printChallengeBanner(challenge: Challenge, index: number, total: number): void {
  console.log();
  console.log(chalk.cyan(`  Challenge ${index + 1}/${total}: ${challenge.title}`));
  console.log(chalk.dim(`  ${challenge.xp} XP  |  +${challenge.bonus_xp} bonus for no hints`));
  console.log();
}

export function printStory(text: string): void {
  console.log(chalk.italic.dim(text));
  console.log();
}

export function printPrompt(text: string): void {
  console.log(chalk.white.bold('  Task:'), chalk.white(text));
  console.log();
}

export function printHint(hint: string, index: number): void {
  console.log(chalk.magenta(`  The Old Wombat whispers: "${hint}"`));
  console.log();
}

export function printValidationResult(result: ValidationResult): void {
  if (result.passed) {
    console.log(chalk.green.bold('  ✓ Correct!'));
  } else {
    console.log(chalk.red.bold('  ✗ Not quite.'));
    for (const f of result.failures) {
      console.log(chalk.red(`    • ${f}`));
    }
  }
  console.log();
}

export function printCommandOutput(stdout: string): void {
  console.log(chalk.dim('  ' + stdout.trimEnd().split('\n').join('\n  ')));
  console.log();
}

export function printReveal(text: string): void {
  console.log(chalk.italic.magenta(`  "${text}"`));
  console.log();
}

export function printXpGain(xp: number, bonusXp: number): void {
  const bonusText = bonusXp > 0 ? chalk.yellow(` (+${bonusXp} bonus — no hints used!)`) : '';
  console.log(chalk.green(`  +${xp} XP earned${bonusText}`));
}

export function printLevelUp(newLevel: number): void {
  console.log();
  console.log(chalk.bold.yellow('  ★ LEVEL UP! ★'));
  console.log(chalk.yellow(`  Bash is now Level ${newLevel}!`));
  console.log(chalk.dim('  "My paws are getting faster..." — Bash'));
  console.log();
}

export function printStatus(playerName: string, xp: number, currentChapter: number): void {
  const level = levelFromXp(xp);
  const toNext = xpToNextLevel(xp);
  console.log();
  console.log(chalk.bold(`  ${playerName}`));
  console.log(`  Level:   ${chalk.yellow(level)}`);
  console.log(`  XP:      ${chalk.cyan(xp)} (${toNext} to next level)`);
  console.log(`  Chapter: ${chalk.magenta(currentChapter)}`);
  console.log();
}
