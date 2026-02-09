import { Question } from "../../questions";

export const TUTORIUM_03: Question[] = [
  // ============================================
  // 1) Vergleichsoperatoren
  // ============================================

  {
    id: "t03-001",
    sourceKind: "tutorium",
    sourceNo: 3,
    sourceTitle: "Tutorium 3 – Bedingungen & Schleifen",
    level: 1,
    type: "mcq",
    prompt: "Welcher Operator bedeutet 'gleich' in Java?",
    choices: [
      { id: "a", text: "=" },
      { id: "b", text: "==" },
      { id: "c", text: "!=" },
    ],
    correctChoiceId: "b",
    explanation:
      "== vergleicht Werte. = ist nur Zuweisung.",
  },

  {
    id: "t03-002",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 1,
    type: "mcq",
    prompt: "Was bedeutet der Operator != ?",
    choices: [
      { id: "a", text: "größer als" },
      { id: "b", text: "ungleich" },
      { id: "c", text: "kleiner gleich" },
    ],
    correctChoiceId: "b",
    explanation: "!= bedeutet: nicht gleich.",
  },

  {
    id: "t03-003",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 1,
    type: "text",
    prompt: "Welcher Datentyp kann nur true oder false speichern?",
    solution: "boolean",
    explanation:
      "boolean speichert genau zwei Werte: true oder false.",
  },

  // ============================================
  // 2) if / else Grundlagen
  // ============================================

  {
    id: "t03-004",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 1,
    type: "mcq",
    prompt: "Wann wird ein else-Block ausgeführt?",
    choices: [
      { id: "a", text: "Immer" },
      { id: "b", text: "Wenn die if-Bedingung false ist" },
      { id: "c", text: "Wenn die Bedingung true ist" },
    ],
    correctChoiceId: "b",
    explanation:
      "else wird ausgeführt, wenn if nicht zutrifft.",
  },

  {
    id: "t03-005",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "number",
    prompt: `
int x = 5;
if (x > 3) {
  x = x + 2;
}
Was ist x danach?`,
    solution: 7,
    explanation:
      "x=5, Bedingung true → x wird um 2 erhöht → 7.",
  },

  {
    id: "t03-006",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "number",
    prompt: `
int x = 2;
if (x > 3) {
  x = 10;
} else {
  x = 20;
}
Was ist x danach?`,
    solution: 20,
    explanation:
      "x>3 ist false → else wird ausgeführt → x=20.",
  },

  // ============================================
  // 3) Logische Operatoren
  // ============================================

  {
    id: "t03-007",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 1,
    type: "mcq",
    prompt: "Was bedeutet && in Java?",
    choices: [
      { id: "a", text: "ODER" },
      { id: "b", text: "UND" },
      { id: "c", text: "NICHT" },
    ],
    correctChoiceId: "b",
    explanation:
      "&& bedeutet logisches UND: beide Bedingungen müssen stimmen.",
  },

  {
    id: "t03-008",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 1,
    type: "mcq",
    prompt: "Was bedeutet || in Java?",
    choices: [
      { id: "a", text: "ODER" },
      { id: "b", text: "UND" },
      { id: "c", text: "GLEICH" },
    ],
    correctChoiceId: "a",
    explanation:
      "|| bedeutet logisches ODER: eine Bedingung reicht.",
  },

  {
    id: "t03-009",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "mcq",
    prompt: "Was macht ! vor einer Bedingung?",
    choices: [
      { id: "a", text: "macht sie doppelt" },
      { id: "b", text: "negiert sie (true→false)" },
      { id: "c", text: "macht daraus eine Zahl" },
    ],
    correctChoiceId: "b",
    explanation:
      "! kehrt boolean um: true wird false und umgekehrt.",
  },

  // ============================================
  // 4) while-Schleifen
  // ============================================

  {
    id: "t03-010",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 1,
    type: "text",
    prompt: "Was ist der Unterschied zwischen if und while?",
    solution: "while wiederholt",
    explanation:
      "if wird einmal geprüft, while wiederholt solange die Bedingung true ist.",
  },

  {
    id: "t03-011",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "number",
    prompt: `
int x = 0;
while (x < 3) {
  x++;
}
Was ist x danach?`,
    solution: 3,
    explanation:
      "x wird hochgezählt: 0→1→2→3, dann stoppt die Schleife.",
  },

  {
    id: "t03-012",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "number",
    prompt: `
int x = 5;
while (x > 0) {
  x = x - 2;
}
Was ist x am Ende?`,
    solution: -1,
    explanation:
      "5→3→1→-1 dann Bedingung false.",
  },

  // ============================================
  // 5) Code-Aufgaben
  // ============================================

  {
    id: "t03-013",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "code",
    prompt: "Schreibe ein if, das prüft ob x größer als 10 ist.",
    codeRules: {
      mustInclude: ["if", "x > 10"],
    },
    explanation:
      "Einfach: if (x > 10) { ... }",
  },

  {
    id: "t03-014",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "code",
    prompt: "Schreibe eine while-Schleife, die i von 0 bis 4 zählt.",
    codeRules: {
      mustInclude: ["while", "i++"],
      mustMatchRegex: ["i\\s*<\\s*5"],
    },
    explanation:
      "while(i<5){ i++; } zählt 0→4.",
  },

  // ============================================
  // 6) Typische Fehler
  // ============================================

  {
    id: "t03-015",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 1,
    type: "mcq",
    prompt: "Was passiert bei: while(true) { } ?",
    choices: [
      { id: "a", text: "läuft einmal" },
      { id: "b", text: "Endlosschleife" },
      { id: "c", text: "Compilerfehler" },
    ],
    correctChoiceId: "b",
    explanation:
      "true bleibt immer true → Schleife endet nie.",
  },

  {
    id: "t03-016",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "mcq",
    prompt: "Was ist falsch an: if(x=5) ?",
    choices: [
      { id: "a", text: "x ist nicht definiert" },
      { id: "b", text: "= ist Zuweisung statt Vergleich" },
      { id: "c", text: "5 ist kein int" },
    ],
    correctChoiceId: "b",
    explanation:
      "In Bedingungen braucht man ==, nicht =.",
  },

  // ============================================
  // 7) Extra Verständnis
  // ============================================

  {
    id: "t03-017",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "text",
    prompt: "Wann ist eine Bedingung in Java true?",
    solution: "wenn sie zutrifft",
    explanation:
      "true bedeutet: Ausdruck ist erfüllt (z.B. 5>3).",
  },

  {
    id: "t03-018",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 2,
    type: "mcq",
    prompt: "Was ist korrekt?",
    choices: [
      { id: "a", text: "while wird mindestens einmal ausgeführt" },
      { id: "b", text: "while wird nur ausgeführt wenn Bedingung true ist" },
      { id: "c", text: "while braucht kein boolean" },
    ],
    correctChoiceId: "b",
    explanation:
      "while prüft zuerst die Bedingung → nur dann läuft es.",
  },

  {
    id: "t03-019",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 3,
    type: "number",
    prompt: `
int x=1;
while(x<10){
 x=x*2;
}
Was ist x am Ende?`,
    solution: 16,
    explanation:
      "1→2→4→8→16, dann stoppt es.",
  },

  {
    id: "t03-020",
    sourceKind: "tutorium",
    sourceNo: 3,
    level: 3,
    type: "text",
    prompt: "Warum braucht while immer einen boolean Ausdruck?",
    solution: "weil nur true oder false entscheidet",
    explanation:
      "Schleife läuft nur weiter, wenn Bedingung true bleibt.",
  },
];
