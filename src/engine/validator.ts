import fs from 'fs';
import path from 'path';
import type { ChallengeValidation } from '../challenges/types.js';
import type { RunResult } from './runner.js';

export interface ValidationResult {
  passed: boolean;
  failures: string[];
}

export function validate(
  result: RunResult,
  validation: ChallengeValidation,
  sandboxDir: string
): ValidationResult {
  const failures: string[] = [];

  // Exit code
  const expectedCode = validation.exit_code ?? 0;
  if (result.exitCode !== expectedCode) {
    failures.push(`Expected exit code ${expectedCode}, got ${result.exitCode}`);
  }

  // stdout contains
  for (const expected of validation.stdout_contains ?? []) {
    if (!result.stdout.includes(expected)) {
      failures.push(`Expected output to contain: "${expected}"`);
    }
  }

  // stdout regex matches
  for (const pattern of validation.stdout_matches ?? []) {
    if (!new RegExp(pattern).test(result.stdout)) {
      failures.push(`Expected output to match pattern: ${pattern}`);
    }
  }

  // files exist
  for (const filePath of validation.files_exist ?? []) {
    if (!fs.existsSync(path.join(sandboxDir, filePath))) {
      failures.push(`Expected file to exist: ${filePath}`);
    }
  }

  // file contains
  for (const check of validation.file_contains ?? []) {
    const fullPath = path.join(sandboxDir, check.path);
    if (!fs.existsSync(fullPath)) {
      failures.push(`Expected file to exist: ${check.path}`);
    } else {
      const content = fs.readFileSync(fullPath, 'utf-8');
      if (!content.includes(check.content)) {
        failures.push(`Expected file "${check.path}" to contain: "${check.content}"`);
      }
    }
  }

  return { passed: failures.length === 0, failures };
}
