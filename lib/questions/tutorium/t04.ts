import { Question } from "../../questions";

export const TUTORIUM_04: Question[] = [
  // ============================================
  // 1) Arrays deklarieren / erzeugen
  // ============================================
  {
    id: "t04-001",
    sourceKind: "tutorium",
    sourceNo: 4,
    sourceTitle: "Tutorium 4 – Arrays & Referenzen",
    level: 1,
    type: "text",
    prompt: "Wie greifst du auf ein einzelnes Element eines Arrays zu?",
    solution: "array[index]",
    explanation: "Zugriff immer über Array[Index], Index startet bei 0.",
  },
  {
    id: "t04-002",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 1,
    type: "mcq",
    prompt: "Bei Arrays beginnt der erste Index bei…",
    choices: [
      { id: "a", text: "1" },
      { id: "b", text: "0" },
      { id: "c", text: "-1" },
    ],
    correctChoiceId: "b",
    explanation: "Array-Indizierung beginnt in Java bei 0.",
  },
  {
    id: "t04-003",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 1,
    type: "text",
    prompt: "Wie heißt das Attribut, mit dem man die Länge eines Arrays bekommt?",
    solution: "length",
    explanation: "a.length liefert die Anzahl der Elemente (int).",
  },
  {
    id: "t04-004",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 1,
    type: "mcq",
    prompt: "Welche Indizes sind für ein Array a mit Länge a.length gültig?",
    choices: [
      { id: "a", text: "0 bis a.length" },
      { id: "b", text: "1 bis a.length" },
      { id: "c", text: "0 bis a.length-1" },
    ],
    correctChoiceId: "c",
    explanation: "Letzter gültiger Index ist length-1.",
  },

  // ============================================
  // 2) Letztes Element / typische Fehler
  // ============================================
  {
    id: "t04-005",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "text",
    prompt: "Wie greifst du auf das letzte Element eines Arrays a zu?",
    solution: "a[a.length-1]",
    explanation: "Letztes Element ist Index length-1.",
  },
  {
    id: "t04-006",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "mcq",
    prompt: "Was passiert bei Zugriff a[a.length]?",
    choices: [
      { id: "a", text: "Syntaxfehler beim Kompilieren" },
      { id: "b", text: "Laufzeitfehler (ArrayIndexOutOfBoundsException)" },
      { id: "c", text: "Gibt automatisch 0 zurück" },
    ],
    correctChoiceId: "b",
    explanation: "Index a.length ist immer 1 zu groß → OutOfBounds zur Laufzeit.",
  },

  // ============================================
  // 3) Arrays als Referenztyp: Kopie vs Referenz
  // ============================================
  {
    id: "t04-007",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "mcq",
    prompt: "Arrays sind in Java…",
    choices: [
      { id: "a", text: "primitive Datentypen" },
      { id: "b", text: "Referenzdatentypen (komplex)" },
      { id: "c", text: "gar keine Datentypen" },
    ],
    correctChoiceId: "b",
    explanation: "Array-Variablen speichern eine Referenz auf die Daten.",
  },
  {
    id: "t04-008",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "text",
    prompt: "Was bedeutet 'int[] c = a;' in Bezug auf Kopie?",
    solution: "keine kopie nur referenz",
    explanation: "c zeigt auf dieselben Array-Daten wie a.",
  },
  {
    id: "t04-009",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 3,
    type: "mcq",
    prompt: "b ist eine echte Kopie von a. c zeigt nur auf a. Was ist richtig?",
    choices: [
      { id: "a", text: "Wenn a[0] geändert wird, ändern sich b[0] und c[0]." },
      { id: "b", text: "Wenn a[0] geändert wird, bleibt b[0] gleich, aber c[0] ändert sich." },
      { id: "c", text: "Wenn a[0] geändert wird, bleibt c[0] gleich." },
    ],
    correctChoiceId: "b",
    explanation: "Kopie b bleibt unabhängig; Referenz c zeigt auf dieselben Daten wie a.",
  },
  {
    id: "t04-010",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "code",
    prompt: "Schreibe Code, der eine Kopie b von int[] a per for-Schleife erzeugt.",
    codeRules: {
      mustInclude: ["new int[a.length]", "for", "b[i] = a[i]"],
    },
    explanation: "Echte Kopie: neues Array + for-Schleife kopiert jedes Element.",
  },

  // ============================================
  // 4) Arrays + Methoden (call by value, Referenzinhalt)
  // ============================================
  {
    id: "t04-011",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "mcq",
    prompt: "Was wird bei Übergabe eines Arrays an eine Methode kopiert?",
    choices: [
      { id: "a", text: "der komplette Inhalt des Arrays" },
      { id: "b", text: "nur die Referenz (Adresse) auf das Array" },
      { id: "c", text: "gar nichts" },
    ],
    correctChoiceId: "b",
    explanation: "Java hat Call-by-Value: bei Arrays wird die Referenz kopiert, nicht der Inhalt.",
  },
  {
    id: "t04-012",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 3,
    type: "mcq",
    prompt: "Mal2-Beispiel: int a=2; mal2(a) verändert a?",
    choices: [
      { id: "a", text: "Ja, a wird verdoppelt" },
      { id: "b", text: "Nein, a bleibt 2" },
    ],
    correctChoiceId: "b",
    explanation: "Bei int wird nur der Wert kopiert, a bleibt unverändert.",
  },
  {
    id: "t04-013",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 3,
    type: "mcq",
    prompt: "Mal2-Beispiel: int[] b={2,1,7}; mal2(b) verändert b[0]?",
    choices: [
      { id: "a", text: "Nein, Arrays werden immer kopiert" },
      { id: "b", text: "Ja, b[0] wird verändert" },
    ],
    correctChoiceId: "b",
    explanation: "Die Referenz wird kopiert → Methode ändert das echte Array.",
  },

  // ============================================
  // 5) Arrays + Schleifen: Ausgeben / Einlesen
  // ============================================
  {
    id: "t04-014",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "code",
    prompt: "Schreibe eine for-Schleife, die alle Elemente eines Arrays a ausgibt (System.out.print).",
    codeRules: {
      mustInclude: ["for", "i < a.length", "System.out.print", "a[i]"],
    },
    explanation: "Standard: for(int i=0;i<a.length;i++) print(a[i]).",
  },
  {
    id: "t04-015",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "code",
    prompt: "Schreibe Code: Nutzer gibt n ein, dann Array a mit n Elementen erzeugen und per for einlesen.",
    codeRules: {
      mustInclude: ["askInt", "new int[n]", "for", "readInt"],
    },
    explanation: "Erst n fragen, dann Array erzeugen, dann in Schleife einlesen.",
  },

  // ============================================
  // 6) Code-Verständnis: arr füllen & rückwärts ausgeben
  // ============================================
  {
    id: "t04-016",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 3,
    type: "text",
    prompt:
      "Code: arr[i]=i*10-7 für i=0..9. Welche Werte stehen danach im Array (von Index 0 bis 9)?",
    solution: "-7 3 13 23 33 43 53 63 73 83",
    explanation: "i*10-7 ergibt genau diese 10 Werte.",
  },
  {
  id: "t04-017",
  sourceKind: "tutorium",
  sourceNo: 4,
  level: 3,
  type: "text",
  prompt:
    "Gegeben ist ein Array arr mit diesen Werten (Index 0..9): -7 3 13 23 33 43 53 63 73 83.\n" +
    "Der folgende Code gibt das Array rückwärts aus:\n" +
    "for(int i=arr.length-1; i>=0; i--) System.out.print(arr[i] + \" \");\n" +
    "Was ist die Ausgabe?",
  solution: "83 73 63 53 43 33 23 13 3 -7",
  explanation:
    "Rückwärts-Ausgabe bedeutet: von Index 9 runter bis 0.",
},

  // ============================================
  // 7) Swap & Indexfehler
  // ============================================
  {
    id: "t04-018",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "code",
    prompt: "Schreibe Code, der a[p] und a[q] vertauscht (mit temp).",
    codeRules: {
      mustInclude: ["temp", "a[p]", "a[q]"],
    },
    explanation: "Standard swap: temp=a[p]; a[p]=a[q]; a[q]=temp;",
  },
  {
    id: "t04-019",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "text",
    prompt: "Was passiert bei p=20 oder p=-1 (bei Arraylänge 9)?",
    solution: "ArrayIndexOutOfBoundsException",
    explanation: "Ungültiger Index → Laufzeitfehler ArrayIndexOutOfBoundsException.",
  },

  // ============================================
  // 8) Maximum & Sorted-Check
  // ============================================
  {
    id: "t04-020",
    sourceKind: "tutorium",
    sourceNo: 4,
    level: 2,
    type: "code",
    prompt: "Schreibe eine Schleife, die max und index des Maximums in int[] a findet.",
    codeRules: {
      mustInclude: ["max", "index", "for", "if", "a[i] > max"],
    },
    explanation: "max=a[0], index=0, dann ab i=1 vergleichen und updaten.",
  },
];
