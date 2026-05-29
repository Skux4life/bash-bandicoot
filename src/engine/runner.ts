import { execSync } from 'child_process';

export interface RunResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

export function runCommand(command: string, cwd: string): RunResult {
  try {
    const stdout = execSync(command, {
      cwd,
      shell: '/bin/bash',
      timeout: 10_000,
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    return { stdout, stderr: '', exitCode: 0 };
  } catch (err: unknown) {
    const e = err as { stdout?: string; stderr?: string; status?: number };
    return {
      stdout: e.stdout ?? '',
      stderr: e.stderr ?? '',
      exitCode: e.status ?? 1,
    };
  }
}
