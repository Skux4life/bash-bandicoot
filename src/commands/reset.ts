import inquirer from 'inquirer';
import chalk from 'chalk';
import { loadSave, writeSave, resetSave } from '../player/store.js';

export async function commandReset(): Promise<void> {
  const { confirm } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirm',
      message: chalk.red('Are you sure? This will wipe all progress.'),
      default: false,
    },
  ]);

  if (confirm) {
    resetSave();
    console.log(chalk.yellow('\n  Save data cleared. Bash starts fresh.\n'));
  } else {
    console.log(chalk.dim('\n  Reset cancelled.\n'));
  }
}
