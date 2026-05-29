#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { commandPlay } from './commands/play.js';
import { commandStatus } from './commands/status.js';
import { commandReset } from './commands/reset.js';

const program = new Command();

program
  .name('bandicoot')
  .description(chalk.yellow('Bash Bandicoot — a whimsical bash learning adventure'))
  .version('1.0.0');

program
  .command('play')
  .description('Start or resume your adventure')
  .action(commandPlay);

program
  .command('status')
  .description('Show your current level, XP, and chapter')
  .action(commandStatus);

program
  .command('reset')
  .description('Wipe all save data and start over')
  .action(commandReset);

program.parse();
