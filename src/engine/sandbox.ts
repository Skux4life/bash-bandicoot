import fs from 'fs';
import path from 'path';
import os from 'os';
import type { ChallengeSetup } from '../challenges/types.js';

export interface Sandbox {
  dir: string;
  cleanup: () => void;
}

export function createSandbox(setup: ChallengeSetup): Sandbox {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bandicoot-'));

  if (setup.files) {
    for (const file of setup.files) {
      const filePath = path.join(dir, file.path);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, file.content, 'utf-8');
    }
  }

  return {
    dir,
    cleanup() {
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}
