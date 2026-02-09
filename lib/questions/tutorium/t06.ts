import { Question } from "../../questions";

export const TUTORIUM_06: Question[] = [
  // =========================================================
  // 1) Wiederholung: Referenzen (Array-Beispiel)
  // =========================================================
  {
    id: "t06-001",
    sourceKind: "tutorium",
    sourceNo: 6,
    sourceTitle: "Tutorium 6 – Objekte, Klassen, Referenzen, Sichtbarkeit",
    level: 1,
    type: "mcq",
    prompt: "Was wird ausgegeben?\n\nint[] a={2,1,7};\nint[] b=a;\na[0]=3;\nSystem.out.println(b[0]);",
    choices: [
      { id: "a", text: "2" },
      { id: "b", text: "3" },
      { id: "c", text: "7" },
    ],
    correctChoiceId: "b",
    explanation:
      "b zeigt auf dasselbe Array wie a. Änderung über a sieht man über b.",
  },
  {
    id: "t06-002",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "mcq",
    prompt: "Was passiert bei set5(a), wenn set5 arr[1]=5 setzt und b=a ist?",
    choices: [
      { id: "a", text: "Nur a[1] wird 5, b bleibt gleich" },
      { id: "b", text: "a[1] und b[1] sind danach 5" },
      { id: "c", text: "Nichts ändert sich" },
    ],
    correctChoiceId: "b",
    explanation:
      "Beide Referenzen zeigen aufs gleiche Array → Änderung ist über beide sichtbar.",
  },

  // =========================================================
  // 2) Klassen: Idee, Attribute, Bauplan
  // =========================================================
  {
    id: "t06-003",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 1,
    type: "text",
    prompt: "Wie nennt man die Eigenschaften in einer Klasse (z.B. geschlecht, groesse, gewicht)?",
    solution: "attribute",
    explanation:
      "In der Vorlesung/Tutorium: Klasse bündelt passende Werte als Attribute.",
  },
  {
    id: "t06-004",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 1,
    type: "mcq",
    prompt: "Was ist eine Klasse am besten beschrieben als…",
    choices: [
      { id: "a", text: "Ein konkretes Objekt im Speicher" },
      { id: "b", text: "Ein Bauplan für Objekte" },
      { id: "c", text: "Ein einzelner int-Wert" },
    ],
    correctChoiceId: "b",
    explanation:
      "Klasse = Datentyp/Bauplan, Objekt = konkrete Instanz.",
  },
  {
    id: "t06-005",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "code",
    prompt:
      "Schreibe die Klassendeklaration Person mit drei public Attributen: char geschlecht, int groesse, double gewicht.",
    codeRules: {
      mustInclude: ["class Person", "public char geschlecht", "public int groesse", "public double gewicht"],
    },
    explanation:
      "Genau das Beispiel aus Tutorium 6 (Person mit 3 Attributen).",
  },

  // =========================================================
  // 3) Objekte: Deklaration vs new
  // =========================================================
  {
    id: "t06-006",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 1,
    type: "mcq",
    prompt: "Was macht: Person p; (ohne new)?",
    choices: [
      { id: "a", text: "Erzeugt ein Person-Objekt" },
      { id: "b", text: "Reserviert nur Platz für eine Referenz" },
      { id: "c", text: "Setzt automatisch alle Attribute" },
    ],
    correctChoiceId: "b",
    explanation:
      "Ohne new existiert noch kein Objekt – nur die Referenzvariable.",
  },
  {
    id: "t06-007",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 1,
    type: "text",
    prompt: "Welches Schlüsselwort erzeugt ein Objekt im Speicher?",
    solution: "new",
    explanation:
      "Objekterzeugung passiert mit new Klassenname().",
  },
  {
    id: "t06-008",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "mcq",
    prompt: "Welche Zeile erzeugt wirklich ein Objekt?",
    choices: [
      { id: "a", text: "Person pers1;" },
      { id: "b", text: "Person pers1 = new Person();" },
      { id: "c", text: "Person = pers1;" },
    ],
    correctChoiceId: "b",
    explanation:
      "new Person() erzeugt das Objekt. Der Rest ist nur Variable/Referenz.",
  },

  // =========================================================
  // 4) Default-Werte
  // =========================================================
  {
    id: "t06-009",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "mcq",
    prompt: "Welcher Default-Wert gilt für int-Attribute bei Objekterzeugung?",
    choices: [
      { id: "a", text: "null" },
      { id: "b", text: "0" },
      { id: "c", text: "1" },
    ],
    correctChoiceId: "b",
    explanation:
      "Primitive Defaultwerte: int→0, double→0.0, boolean→false, char→'\\u0000'.",
  },
  {
    id: "t06-010",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "mcq",
    prompt: "Welcher Default-Wert gilt für Referenztypen (z.B. String, int[], Person)?",
    choices: [
      { id: "a", text: "0" },
      { id: "b", text: "false" },
      { id: "c", text: "null" },
    ],
    correctChoiceId: "c",
    explanation:
      "Referenztypen sind initial null, bis ein Objekt/Array erzeugt wird.",
  },

  // =========================================================
  // 5) Zugriff: Punktoperator
  // =========================================================
  {
    id: "t06-011",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 1,
    type: "text",
    prompt: "Wie greifst du auf ein public Attribut eines Objekts zu?",
    solution: "punktoperator",
    explanation:
      "Zugriff/Schreiben: objektname.attributName (Punktoperator).",
  },
  {
    id: "t06-012",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "code",
    prompt: "Schreibe eine Zeile, die pers1.geschlecht auf 'm' setzt.",
    codeRules: { mustInclude: ["pers1.geschlecht", "=", "'m'"] },
    explanation:
      "Wie im Tutorium: pers1.geschlecht = 'm';",
  },

  // =========================================================
  // 6) Mehrere Klassen / Kompilieren
  // =========================================================
  {
    id: "t06-013",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "mcq",
    prompt: "Ein Programm besteht aus mehreren Klassen. Was stimmt?",
    choices: [
      { id: "a", text: "Alle Klassen müssen in einer Datei stehen" },
      { id: "b", text: "Jede Klasse ist typischerweise in einer eigenen Datei" },
      { id: "c", text: "Nur Klassen ohne main dürfen existieren" },
    ],
    correctChoiceId: "b",
    explanation:
      "Typisch: jede Klasse in eigener Datei; eine Hauptklasse hat main.",
  },
  {
    id: "t06-014",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "text",
    prompt: "Welche Klasse kompiliert man, wenn es mehrere Klassen gibt (und eine hat main)?",
    solution: "hauptklasse",
    explanation:
      "Man kompiliert die Hauptklasse (mit main); die anderen werden dabei automatisch mit kompiliert.",
  },

  // =========================================================
  // 7) Arrays von Objekten
  // =========================================================
  {
    id: "t06-015",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "mcq",
    prompt: "Person[] person = new Person[3]; Was ist danach im Array gespeichert?",
    choices: [
      { id: "a", text: "3 fertige Person-Objekte" },
      { id: "b", text: "3 Referenzen (anfangs null)" },
      { id: "c", text: "3 ints" },
    ],
    correctChoiceId: "b",
    explanation:
      "Das Array hat Plätze für Referenzen – Objekte müssen pro Element extra mit new erzeugt werden.",
  },
  {
  id: "t06-016",
  sourceKind: "tutorium",
  sourceNo: 6,
  level: 2,
  type: "code",
  prompt:
    "Gegeben ist: Person[] person = new Person[3];\n" +
    "Schreibe die Zeile, die ein neues Person-Objekt im Element person[0] speichert.",
  codeRules: { mustInclude: ["person[0]", "=", "new Person()"] },
  explanation:
    "Ein Array von Objekten enthält zunächst null-Referenzen. Du musst pro Element ein Objekt erzeugen: person[0] = new Person();",
},
  // =========================================================
  // 8) Objekte & Referenzen (Aliasing)
  // =========================================================
  {
    id: "t06-017",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "text",
    prompt: "Wenn zwei Variablen auf dasselbe Objekt zeigen: Wie nennt man das Problem/Prinzip oft?",
    solution: "referenz",
    explanation:
      "Wichtig ist: beide Variablen enthalten dieselbe Referenz → Änderungen sind überall sichtbar.",
  },

  // =========================================================
  // 9) Zugriffsmodifikatoren
  // =========================================================
  {
    id: "t06-018",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 1,
    type: "mcq",
    prompt: "Welche Sichtbarkeit bedeutet: 'nur innerhalb derselben Klasse sichtbar'?",
    choices: [
      { id: "a", text: "public" },
      { id: "b", text: "private" },
      { id: "c", text: "protected" },
    ],
    correctChoiceId: "b",
    explanation:
      "private → nur in derselben Klasse.",
  },
  {
    id: "t06-019",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "mcq",
    prompt: "Welche Sichtbarkeit ist von überall sichtbar?",
    choices: [
      { id: "a", text: "private" },
      { id: "b", text: "default" },
      { id: "c", text: "public" },
    ],
    correctChoiceId: "c",
    explanation:
      "public ist überall sichtbar.",
  },
  {
    id: "t06-020",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 2,
    type: "text",
    prompt: "Was ist die Empfehlung im Tutorium: eher maximale oder minimale Sichtbarkeit vergeben?",
    solution: "minimal",
    explanation:
      "Best practice: alles mit minimal möglicher Sichtbarkeit versehen.",
  },

  // =========================================================
  // 10) Even/Odd – indirekte Rekursion
  // =========================================================
  {
    id: "t06-021",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 3,
    type: "text",
    prompt: "Even/Odd-Aufgabe: Was ist die Abbruchbedingung für even(i) / odd(i)?",
    solution: "i==0",
    explanation:
      "Abbruch bei Übergabe 0; dann ist even(0)=true und odd(0)=false.",
  },
  {
    id: "t06-022",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 3,
    type: "mcq",
    prompt: "Even/Odd-Aufgabe: Welche Werte sind korrekt?",
    choices: [
      { id: "a", text: "even(0)=false, odd(0)=true" },
      { id: "b", text: "even(0)=true, odd(0)=false" },
      { id: "c", text: "even(1)=true, odd(1)=false" },
    ],
    correctChoiceId: "b",
    explanation:
      "Base Case: 0 ist gerade → even true; odd false.",
  },
  {
    id: "t06-023",
    sourceKind: "tutorium",
    sourceNo: 6,
    level: 3,
    type: "code",
    prompt:
      "Schreibe die Rekursionsidee: even(i) ruft odd(i-1) auf und odd(i) ruft even(i-1) auf (mit Abbruch bei i==0).",
    codeRules: {
      mustInclude: ["even", "odd", "if", "i==0"],
      mustMatchRegex: ["odd\\s*\\(\\s*i\\s*-\\s*1\\s*\\)", "even\\s*\\(\\s*i\\s*-\\s*1\\s*\\)"],
    },
    explanation:
      "Indirekte Rekursion: even(i) → odd(i-1), odd(i) → even(i-1), jeweils mit Base Case i==0.",
  },
];
