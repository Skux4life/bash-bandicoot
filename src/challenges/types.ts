export interface ChallengeSetupFile {
  path: string;
  content: string;
}

export interface ChallengeSetup {
  files?: ChallengeSetupFile[];
}

export interface ChallengeValidation {
  stdout_contains?: string[];
  stdout_matches?: string[]; // regex patterns
  exit_code?: number;
  files_exist?: string[];
  file_contains?: { path: string; content: string }[];
}

export interface Challenge {
  id: string;
  chapter: number;
  title: string;
  xp: number;
  bonus_xp: number;
  story: string;
  prompt: string;
  hints: string[];
  setup: ChallengeSetup;
  validation: ChallengeValidation;
  reveal?: string;
}
