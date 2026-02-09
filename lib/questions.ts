export type QuestionType = "number" | "text" | "mcq" | "code";
export type SourceKind = "tutorium" | "uebung";

export type CodeRule = {
  mustInclude?: string[];
  mustMatchRegex?: string[];
  mustNotInclude?: string[];
};

export type Question = {
  id: string;

  // Organisation (B)
  sourceKind: SourceKind;
  sourceNo: number;
  sourceTitle?: string;

  // Optional: fachlich (A) für später
  tags?: string[];

  level: 1 | 2 | 3;
  type: QuestionType;
  prompt: string;

  // A) number/text
  solution?: number | string;
  tolerance?: number;

  // A) mcq
  choices?: { id: string; text: string }[];
  correctChoiceId?: string;

  // B) code
  codeRules?: CodeRule;

  explanation: string;
  hint?: string;
};

// Tutorien
import { TUTORIUM_01 } from "./questions/tutorium/t01";

import { TUTORIUM_02 } from "./questions/tutorium/t02";

import { TUTORIUM_03 } from "./questions/tutorium/t03";

import { TUTORIUM_04} from "./questions/tutorium/t04";

import { TUTORIUM_05} from "./questions/tutorium/t05";



export const QUESTIONS: Question[] = [
  ...TUTORIUM_01,
  ...TUTORIUM_02,
  ...TUTORIUM_03,
  ...TUTORIUM_04,
  ...TUTORIUM_05,
  // ...TUTORIUM_12,
];
