import { Question } from "../../questions";

export const TUTORIUM_01: Question[] = [
  // -------------------------
  // A) Verständnis / Text
  // -------------------------
  {
    id: "t01-001",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "text",
    prompt: "Wie heißt der Befehl zum Kompilieren einer Java-Datei Hello.java im Terminal?",
    solution: "javac Hello.java",
    explanation: "Kompilieren: javac <Datei>.java erzeugt .class Dateien. :contentReference[oaicite:1]{index=1}",
    hint: "Kompilieren ≠ Ausführen."
  },
  {
    id: "t01-002",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "text",
    prompt: "Wie heißt der Befehl zum Ausführen des kompilierten Programms Hello (ohne .class)?",
    solution: "java Hello",
    explanation: "Ausführen: java <Klassenname> startet die JVM und führt main aus. :contentReference[oaicite:2]{index=2}"
  },
  {
    id: "t01-003",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "mcq",
    prompt: "Was ist ein Compilerfehler (compile-time error)?",
    choices: [
      { id: "a", text: "Fehler, der erst nach Stunden Laufzeit auftaucht." },
      { id: "b", text: "Fehler, der den Compiler daran hindert, das Programm zu übersetzen." },
      { id: "c", text: "Fehler, der nur bei schneller CPU passiert." },
      { id: "d", text: "Fehler, den Java ignoriert." }
    ],
    correctChoiceId: "b",
    explanation: "Compilerfehler verhindern die Übersetzung; javac meldet sie mit Zeilennummer. :contentReference[oaicite:3]{index=3}"
  },

  // -------------------------
  // A) Hello.java Fehler-Quiz
  // -------------------------
  {
    id: "t01-004",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 2,
    type: "text",
    prompt: "Hello.java: Wenn du in Zeile 3 das Semikolon ';' löschst – welche Meldung kommt typischerweise?",
    solution: "';'expected",
    explanation: "Ohne Semikolon erwartet der Compiler eins: error ... ';' expected. ",
    hint: "In Tutorium 1 steht die exakte Meldung."
  },
  {
    id: "t01-005",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 2,
    type: "text",
    prompt: "Hello.java: Wenn du die schließende '}' löschst – wie heißt der typische Fehler?",
    solution: "reached end of file while parsing",
    explanation: "Fehlende schließende Klammer → Parser kommt ans Dateiende: reached end of file while parsing. "
  },
  {
    id: "t01-006",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 2,
    type: "text",
    prompt: "Hello.java: Wenn du 'System' klein als 'system' schreibst – was ist die typische Fehlermeldung?",
    solution: "package system does not exist",
    explanation: "Java ist case-sensitive. 'system' wird wie ein Package interpretiert: package system does not exist. "
  },

  // -------------------------
  // A) Kommentare
  // -------------------------
  {
    id: "t01-007",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "mcq",
    prompt: "Welche Kommentararten gibt es laut Tutorium 1?",
    choices: [
      { id: "a", text: "Nur // Kommentare" },
      { id: "b", text: "Nur /* */ Kommentare" },
      { id: "c", text: "// einzeilig und /* */ mehrzeilig" },
      { id: "d", text: "Kommentare sind in Java verboten" }
    ],
    correctChoiceId: "c",
    explanation: "Es gibt einzeilige // und mehrzeilige /* */ (nicht verschachtelbar). :contentReference[oaicite:7]{index=7}"
  },

  // -------------------------
  // A) Variablen & Typen
  // -------------------------
  {
    id: "t01-008",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "text",
    prompt: "Kurz: Was ist eine Variable (in eigenen Worten, 1 Satz)?",
    solution: "ein behaelter fuer einen wert",
    explanation: "Im Tutorium: Variable = Behälter/Speicherplatz für Werte; Typ/Name bleiben gleich, Wert kann sich ändern. :contentReference[oaicite:8]{index=8}",
    hint: "Einfach: Speicherplatz mit Name."
  },
  {
    id: "t01-009",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "mcq",
    prompt: "Welche Aussage stimmt?",
    choices: [
      { id: "a", text: "Typ einer Variable kann sich während der Laufzeit beliebig ändern." },
      { id: "b", text: "Name und Typ bleiben, aber der Wert kann sich ändern." },
      { id: "c", text: "Variablen haben keinen Typ." },
      { id: "d", text: "Strings sind primitive Datentypen." }
    ],
    correctChoiceId: "b",
    explanation: "Tutorium: Variable hat Typ, Namen, Wert; Wert kann sich ändern, Typ/Name nicht. :contentReference[oaicite:9]{index=9}"
  },

  // -------------------------
  // B) Code-Aufgaben (Regelcheck)
  // -------------------------
  {
    id: "t01-010",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "code",
    prompt: "Schreibe ein minimales Hello-World Programm in Java (class + main + System.out.println).",
    codeRules: {
      mustInclude: ["class", "public static void main", "System.out.println"],
      mustMatchRegex: ["class\\s+\\w+", "public\\s+static\\s+void\\s+main\\s*\\("]
    },
    explanation: "Wir checken nur grob, ob class, main und println vorhanden sind (Tutorium 1 Basics). :contentReference[oaicite:10]{index=10}",
    hint: "Main-Signatur exakt."
  },
  {
    id: "t01-011",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 2,
    type: "code",
    prompt: "Schreibe 2 Beispiele für Kommentare: 1x // und 1x /* */ (in Java).",
    codeRules: {
      mustInclude: ["//", "/*", "*/"]
    },
    explanation: "Tutorium 1: einzeilig //, mehrzeilig /* */. :contentReference[oaicite:11]{index=11}"
  },

  // -------------------------
  // A) Mini-Checks zu „Kompilieren vs Ausführen“
  // -------------------------
  {
    id: "t01-012",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 2,
    type: "mcq",
    prompt: "Was entsteht nach erfolgreichem 'javac Hello.java' typischerweise?",
    choices: [
      { id: "a", text: "Hello.txt" },
      { id: "b", text: "Hello.class" },
      { id: "c", text: "Hello.exe" },
      { id: "d", text: "Hello.png" }
    ],
    correctChoiceId: "b",
    explanation: "Kompilieren erzeugt Bytecode in .class Dateien. :contentReference[oaicite:12]{index=12}"
  },
  {
    id: "t01-013",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 2,
    type: "text",
    prompt: "Warum muss man beim Ausführen 'java Hello' schreiben und nicht 'java Hello.java'?",
    solution: "weil java den klassennamen erwartet",
    explanation: "Der Interpreter startet eine Klasse (Bytecode), daher Klassenname ohne .java. :contentReference[oaicite:13]{index=13}"
  },

  // -------------------------
  // A) Datentypen / String (easy)
  // -------------------------
  {
    id: "t01-014",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "mcq",
    prompt: "Welche Aussage passt zu 'String' im Tutorium 1?",
    choices: [
      { id: "a", text: "String ist ein spezieller komplexer Datentyp, der sich oft ähnlich wie primitive anfühlt." },
      { id: "b", text: "String ist ein int." },
      { id: "c", text: "String ist ein boolean." },
      { id: "d", text: "String kann nur Zahlen speichern." }
    ],
    correctChoiceId: "a",
    explanation: "Tutorium: primitive + spezieller komplexer Typ String. :contentReference[oaicite:14]{index=14}"
  },

  // -------------------------
  // B) Code: Variablen deklarieren (Regelcheck)
  // -------------------------
  {
    id: "t01-015",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "code",
    prompt: "Deklariere 3 Variablen: int alter, double groesse, String name (nur Deklarationen).",
    codeRules: {
      mustInclude: ["int alter", "double groesse", "String name"]
    },
    explanation: "Tutorium 1: Variablen haben Typ + Namen. Wir checken einfache Deklarationen. :contentReference[oaicite:15]{index=15}",
    hint: "Nur Deklaration reicht."
  },

  // -------------------------
  // A) Mini-Fragen zur Case-Sensitivity
  // -------------------------
  {
    id: "t01-016",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "mcq",
    prompt: "Java ist case-sensitive bedeutet:",
    choices: [
      { id: "a", text: "Groß-/Kleinschreibung ist egal." },
      { id: "b", text: "System und system sind für Java unterschiedliche Dinge." },
      { id: "c", text: "Nur Zahlen sind erlaubt." },
      { id: "d", text: "Klassen dürfen keine Großbuchstaben enthalten." }
    ],
    correctChoiceId: "b",
    explanation: "Tutorium 1 zeigt genau diesen Fehler mit System/system. "
  },

  // -------------------------
  // A) Erklärung: was macht main?
  // -------------------------
  {
    id: "t01-017",
    sourceKind: "tutorium",
    sourceNo: 1,
    sourceTitle: "Tutorium 1 – Grundlagen, Compiler, Variablen",
    level: 1,
    type: "text",
    prompt: "Welche Methode wird beim Start eines Java-Programms (normalerweise) zuerst ausgeführt?",
    solution: "main",
    explanation: "Beim Ausführen startet Java die main-Methode der gewählten Klasse. :contentReference[oaicite:17]{index=17}",
    hint: "public static void main(...)"
  }
];
