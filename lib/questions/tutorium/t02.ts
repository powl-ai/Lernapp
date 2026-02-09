import { Question } from "../../questions";

export const TUTORIUM_02: Question[] = [
  // ============================================
  // 1) Ausdrücke & Operatoren
  // ============================================

  {
    id: "t02-001",
    sourceKind: "tutorium",
    sourceNo: 2,
    sourceTitle: "Ausdrücke & Operatoren",
    level: 1,
    type: "text",
    prompt:
      "Aufgabe: In 'x = -x + y*5;' — welche sind Variablen?",
    solution: "x und y",
    explanation:
      "In diesem Ausdruck sind x und y Variablen. Die 5 ist ein Literal, die Zeichen = - + * sind Operatoren.",
    hint: "Variablen sind die Namen, nicht die Zahlen.",
  },

  {
    id: "t02-002",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "text",
    prompt:
      "In 'x = -x + y*5;' — was ist das Literal (Konstante)?",
    solution: "5",
    explanation:
      "Die Zahl 5 ist ein Literal (Konstante).",
  },

  {
    id: "t02-003",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "mcq",
    prompt: "Welche Operator-Reihenfolge gilt in Java?",
    choices: [
      { id: "a", text: "Addition vor Multiplikation" },
      { id: "b", text: "Klammern zuerst, dann * / %, dann + -" },
      { id: "c", text: "Zuweisung zuerst" },
    ],
    correctChoiceId: "b",
    explanation:
      "Java folgt mathematischen Regeln: Erst (), dann Vorzeichen, dann * / %, dann + -, zuletzt =.",
  },

  // ============================================
  // 2) Zuweisungen
  // ============================================

  {
    id: "t02-004",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "number",
    prompt:
      "Aufgabe: int i=10; int x=i+i; Welchen Wert hat x?",
    solution: 20,
    explanation:
      "i ist 10. Rechts wird i+i ausgewertet → 10+10 = 20 → dann nach x geschrieben.",
  },

  {
    id: "t02-005",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "mcq",
    prompt:
      "Aufgabe: i+i = x; Was passiert?",
    choices: [
      { id: "a", text: "x wird doppelt so groß wie i" },
      { id: "b", text: "Syntaxfehler, Ausdruck darf nicht links stehen" },
      { id: "c", text: "Java tauscht automatisch die Seiten" },
    ],
    correctChoiceId: "b",
    explanation:
      "Links einer Zuweisung muss immer eine Variable stehen, kein Ausdruck.",
  },

  {
    id: "t02-006",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "number",
    prompt:
      "Aufgabe: int i=10; i = 2*i+1; Welchen Wert hat i danach?",
    solution: 21,
    explanation:
      "Rechts wird zuerst gerechnet: 2*10=20, dann +1 → 21, danach wird i überschrieben.",
  },

  // ============================================
  // 3) Variablen-Tabelle (Werte nach Zeilen)
  // ============================================

  {
    id: "t02-007",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 2,
    type: "number",
    prompt:
      "Tabelle: int x=2; int y; y=3; int z=5; x=(y+z)*2; → Wert von x?",
    solution: 16,
    explanation:
      "y=3, z=5 → (3+5)=8 → *2 =16.",
  },

  {
    id: "t02-008",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 2,
    type: "number",
    prompt:
      "Fortsetzung: danach x=x+1; → Wert von x?",
    solution: 17,
    explanation:
      "x war 16, +1 ergibt 17.",
  },

  {
    id: "t02-009",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 3,
    type: "number",
    prompt:
      "Fortsetzung: z = x + y*z; mit x=17,y=3,z=5 → neuer Wert von z?",
    solution: 32,
    explanation:
      "y*z = 3*5=15, dann x+15 = 17+15=32.",
  },

  // ============================================
  // 4) Typumwandlung (Cast)
  // ============================================

  {
    id: "t02-010",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "number",
    prompt:
      "double d=3.9; int i=(int)d; Welchen Wert hat i?",
    solution: 3,
    explanation:
      "Beim Cast auf int gehen Nachkommastellen verloren: 3.9 → 3.",
  },

  {
    id: "t02-011",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 2,
    type: "number",
    prompt:
      "double y = 2/3; Welchen Wert hat y?",
    solution: 0,
    explanation:
      "2 und 3 sind int → ganzzahlige Division: 2/3 = 0 → dann als double: 0.0.",
    hint: "Beide Operanden int → Nachkommastellen weg.",
  },

  {
    id: "t02-012",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 2,
    type: "text",
    prompt:
      "Wie erhält man bei 2/3 ein Ergebnis mit Nachkommastellen?",
    solution: "mindestens ein operand muss double sein",
    explanation:
      "Z.B. 2.0/3 oder (double)2/3 liefert 0.6666 statt 0.",
    hint: "Ein Punkt in einer Zahl reicht schon.",
  },

  // ============================================
  // 5) Brutto-Netto Rechner
  // ============================================

  {
    id: "t02-013",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "text",
    prompt:
      "Formel: netto = brutto - brutto*(steuer/100). Was wird hier berechnet?",
    solution: "nettolohn",
    explanation:
      "Es wird der Nettobetrag berechnet, indem die Steuer vom Brutto abgezogen wird.",
  },

  {
    id: "t02-014",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 2,
    type: "code",
    prompt:
      "Schreibe eine Methode brutto(lohn,stunden), die lohn*stunden zurückgibt.",
    codeRules: {
      mustInclude: ["return", "*"],
      mustMatchRegex: ["double\\s+brutto", "static"],
    },
    explanation:
      "Im Tutorium: public static double brutto(double lohn,int stunden){ return lohn*stunden; }",
    hint: "Rückgabetyp ist double.",
  },

  {
    id: "t02-015",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 2,
    type: "code",
    prompt:
      "Schreibe eine Methode netto(g,s), die g - (g*(s/100)) zurückgibt.",
    codeRules: {
      mustInclude: ["return", "/100"],
      mustMatchRegex: ["double\\s+netto", "static"],
    },
    explanation:
      "Genau wie im Tutorium: netto berechnet Steuerabzug vom Gehalt.",
  },

  // ============================================
  // 6) Methoden-Aufbau
  // ============================================

  {
    id: "t02-016",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "mcq",
    prompt:
      "Welche Sichtbarkeit hat die main-Methode?",
    choices: [
      { id: "a", text: "private" },
      { id: "b", text: "public" },
      { id: "c", text: "protected" },
    ],
    correctChoiceId: "b",
    explanation:
      "main ist public, damit Java sie starten kann.",
  },

  {
    id: "t02-017",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "text",
    prompt:
      "Woran erkennt man, dass eine Methode direkt aufrufbar ist?",
    solution: "static",
    explanation:
      "Das Schlüsselwort static zeigt: Methode gehört zur Klasse, nicht zu einem Objekt.",
  },

  {
    id: "t02-018",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 1,
    type: "text",
    prompt:
      "Was bedeutet Rückgabetyp void?",
    solution: "kein rueckgabewert",
    explanation:
      "void heißt: die Methode gibt keinen Wert zurück.",
  },

  // ============================================
  // 7) Terminal & Eingabe
  // ============================================

  {
    id: "t02-019",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 2,
    type: "mcq",
    prompt:
      "Welche Methode liest einen int von der Konsole (Terminal-Klasse)?",
    choices: [
      { id: "a", text: "Terminal.readInt()" },
      { id: "b", text: "Terminal.readString()" },
      { id: "c", text: "Terminal.askDouble()" },
    ],
    correctChoiceId: "a",
    explanation:
      "Terminal.readInt() liest eine ganze Zahl ein.",
  },

  {
    id: "t02-020",
    sourceKind: "tutorium",
    sourceNo: 2,
    level: 2,
    type: "text",
    prompt:
      "Wie ruft man Methoden aus anderen Klassen allgemein auf?",
    solution: "Klassenname.Methodenname",
    explanation:
      "Syntax: Klassenname.Methodenname(...); z.B. Math.abs(x).",
  },
];
