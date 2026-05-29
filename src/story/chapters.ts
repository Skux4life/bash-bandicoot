import chalk from 'chalk';

export interface Chapter {
  number: number;
  name: string;
  location: string;
  theme: string;
  requiredLevel: number;
  intro: string;
  outro: string;
}

export const CHAPTERS: Chapter[] = [
  {
    number: 1,
    name: 'The Burrow',
    location: 'The Burrow',
    theme: 'Navigation: ls, cd, pwd, mkdir',
    requiredLevel: 1,
    intro: [
      "Bash blinks in the dim light of the burrow.",
      "Somewhere deep in the filesystem, something has gone wrong.",
      "Files are missing. Directories are scrambled. The daemon_overlord has been here.",
      "\"I have to find what it took,\" Bash mutters, nose twitching.",
      "Time to start digging.",
    ].join('\n'),
    outro: [
      "The burrow is clear. Bash sniffs the last corrupted path and shakes his head.",
      "\"This leads deeper,\" he whispers. \"Into Ferngrove Forest.\"",
      "The trees ahead are thick. The filesystem, tangled.",
      "But Bash has found his footing.",
    ].join('\n'),
  },
  {
    number: 2,
    name: 'Ferngrove Forest',
    location: 'Ferngrove Forest',
    theme: 'Finding things: find, globs',
    requiredLevel: 3,
    intro: [
      "The forest is dense with nested directories.",
      "Somewhere in here, the daemon_overlord has hidden its tracks.",
      "An old wombat emerges from behind a gnarled root.",
      "\"You'll need to search carefully,\" it rasps. \"Not everything is where it seems.\"",
    ].join('\n'),
    outro: [
      "The last hidden file found, Bash emerges from the forest canopy.",
      "The path forward hums with broken pipes and redirected streams.",
      "The Pipe Marshes lie ahead.",
    ].join('\n'),
  },
];

export function printChapterIntro(chapter: Chapter): void {
  console.log();
  console.log(chalk.yellow('━'.repeat(50)));
  console.log(chalk.bold.yellow(`  Chapter ${chapter.number}: ${chapter.name}`));
  console.log(chalk.yellow('━'.repeat(50)));
  console.log();
  console.log(chalk.italic(chapter.intro));
  console.log();
}

export function printChapterOutro(chapter: Chapter): void {
  console.log();
  console.log(chalk.green('━'.repeat(50)));
  console.log(chalk.italic(chapter.outro));
  console.log(chalk.green('━'.repeat(50)));
  console.log();
}
