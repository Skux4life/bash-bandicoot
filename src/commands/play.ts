import inquirer from 'inquirer';
import chalk from 'chalk';
import { loadSave, writeSave } from '../player/store.js';
import { levelFromXp, xpToNextLevel } from '../player/profile.js';
import { getChallengesForChapter, loadChallenges } from '../challenges/index.js';
import { createSandbox } from '../engine/sandbox.js';
import { runCommand } from '../engine/runner.js';
import { validate } from '../engine/validator.js';
import { CHAPTERS, printChapterIntro, printChapterOutro } from '../story/chapters.js';
import {
  printChallengeBanner,
  printStory,
  printPrompt,
  printHint,
  printValidationResult,
  printCommandOutput,
  printReveal,
  printXpGain,
  printLevelUp,
} from '../ui/display.js';
import type { Challenge } from '../challenges/types.js';

export async function commandPlay(): Promise<void> {
  const save = loadSave();

  const chapter = CHAPTERS.find((c) => c.number === save.currentChapter);
  if (!chapter) {
    console.log(chalk.red('\n  No more chapters available. You have conquered the shell!\n'));
    return;
  }

  // Check level requirement
  const currentLevel = levelFromXp(save.xp);
  if (currentLevel < chapter.requiredLevel) {
    console.log(
      chalk.yellow(
        `\n  You need to be Level ${chapter.requiredLevel} to enter ${chapter.name}.\n` +
          `  You are Level ${currentLevel}. Keep grinding!\n`
      )
    );
    return;
  }

  const challenges = getChallengesForChapter(save.currentChapter);
  const remaining = challenges.filter((c) => !save.completedChallenges.includes(c.id));

  if (remaining.length === 0) {
    // Chapter complete — show outro and advance
    printChapterOutro(chapter);
    save.currentChapter += 1;
    writeSave(save);
    console.log(chalk.green(`  Chapter ${chapter.number} complete! Moving to Chapter ${save.currentChapter}.\n`));
    return;
  }

  // Show chapter intro if no challenges completed yet in this chapter
  const anyDoneInChapter = challenges.some((c) => save.completedChallenges.includes(c.id));
  if (!anyDoneInChapter) {
    const { skipIntro } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'skipIntro',
        message: chalk.dim('Skip chapter intro?'),
        default: false,
      },
    ]);
    if (!skipIntro) {
      printChapterIntro(chapter);
    }
  }

  // Play the next incomplete challenge
  const challenge = remaining[0];
  const completedInChapter = challenges.length - remaining.length;
  await playChallenge(challenge, completedInChapter, challenges.length, save, writeSave);
}

async function playChallenge(
  challenge: Challenge,
  index: number,
  total: number,
  save: ReturnType<typeof loadSave>,
  persist: typeof writeSave
): Promise<void> {
  printChallengeBanner(challenge, index, total);
  printStory(challenge.story);
  printPrompt(challenge.prompt);

  let hintsUsed = 0;
  let solved = false;

  while (!solved) {
    const { action } = await inquirer.prompt([
      {
        type: 'select',
        name: 'action',
        message: 'What do you want to do?',
        choices: [
          { name: 'Enter a command', value: 'command' },
          ...(hintsUsed < challenge.hints.length
            ? [{ name: `Get a hint (${challenge.hints.length - hintsUsed} remaining)`, value: 'hint' }]
            : []),
          { name: 'Skip this challenge', value: 'skip' },
        ],
      },
    ]);

    if (action === 'skip') {
      console.log(chalk.dim('\n  Skipped.\n'));
      return;
    }

    if (action === 'hint') {
      printHint(challenge.hints[hintsUsed], hintsUsed);
      hintsUsed++;
      continue;
    }

    // Enter a command
    const { command } = await inquirer.prompt([
      {
        type: 'input',
        name: 'command',
        message: chalk.cyan('$'),
        prefix: '',
      },
    ]);

    const sandbox = createSandbox(challenge.setup);
    const result = runCommand(command as string, sandbox.dir);
    const validation = validate(result, challenge.validation, sandbox.dir);
    sandbox.cleanup();

    printValidationResult(validation);

    if (validation.passed) {
      solved = true;
      if (result.stdout.trim()) printCommandOutput(result.stdout);
      if (challenge.reveal) printReveal(challenge.reveal);
      const prevLevel = levelFromXp(save.xp);
      const earnedXp = challenge.xp + (hintsUsed === 0 ? challenge.bonus_xp : 0);
      save.xp += earnedXp;
      save.completedChallenges.push(challenge.id);
      const newLevel = levelFromXp(save.xp);
      save.level = newLevel;

      printXpGain(challenge.xp, hintsUsed === 0 ? challenge.bonus_xp : 0);
      if (newLevel > prevLevel) {
        printLevelUp(newLevel);
      }

      persist(save);
    }
  }
}
