import { Question } from "../../questions";

export const TUTORIUM_05: Question[] = [
  // =========================================================
  // 1) Ordnen in Klassen + statische Methoden
  // =========================================================
  {
    id: "t05-001",
    sourceKind: "tutorium",
    sourceNo: 5,
    sourceTitle: "Tutorium 5 – Klassen ordnen, 2D-Arrays, Rekursion",
    level: 1,
    type: "mcq",
    prompt: "Wie ruft man eine statische Methode aus einer anderen Klasse auf?",
    choices: [
      { id: "a", text: "methodName(...)" },
      { id: "b", text: "objekt.methodName(...)" },
      { id: "c", text: "Klassenname.methodName(...)" },
    ],
    correctChoiceId: "c",
    explanation:
      "Statische Methoden werden über den Klassennamen aufgerufen: Klassenname.methodName(...).",
  },
  {
    id: "t05-002",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 1,
    type: "text",
    prompt: "Wie heißt die Methode, die in ArrayInspektor prüft, ob 'suche' zweimal hintereinander vorkommt?",
    solution: "hatNN",
    explanation:
      "In Tutorium 5 ist das Beispiel: ArrayInspektor.hatNN(numbers, suche).",
  },
  {
    id: "t05-003",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "mcq",
    prompt: "Warum läuft die for-Schleife bei hatNN bis numbers.length - 1?",
    choices: [
      { id: "a", text: "Damit numbers[i+1] nicht out-of-bounds wird" },
      { id: "b", text: "Weil Arrays bei 1 anfangen" },
      { id: "c", text: "Weil length die letzte gültige Position ist" },
    ],
    correctChoiceId: "a",
    explanation:
      "Man greift auf numbers[i+1] zu – deshalb muss i maximal length-2 sein.",
  },
  {
    id: "t05-004",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "mcq",
    prompt: "nums = {2,3,2,2,5,6}. Was liefert hatNN(nums, 2)?",
    choices: [
      { id: "a", text: "true" },
      { id: "b", text: "false" },
    ],
    correctChoiceId: "a",
    explanation:
      "Im Array kommt 2,2 direkt hintereinander vor (an den Positionen 2 und 3).",
  },
  {
    id: "t05-005",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "code",
    prompt: "Schreibe eine for-Schleife, die testet, ob in nums das Paar 2-2 vorkommt (wie in Hat22).",
    codeRules: {
      mustInclude: ["for", "nums.length-1", "nums[i]==2", "nums[i+1]==2"],
    },
    explanation:
      "Genau so wie im Tutorium: i < nums.length-1 und Vergleich mit nums[i+1].",
  },

  // =========================================================
  // 2) Mehrdimensionale Arrays (2D)
  // =========================================================
  {
    id: "t05-006",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 1,
    type: "text",
    prompt: "Wie deklariert man ein 2D-Array von int in Java?",
    solution: "int[][]",
    explanation:
      "2D-Array: int[][] name;",
  },
  {
    id: "t05-007",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 1,
    type: "mcq",
    prompt: "Was bedeutet new int[3][4]?",
    choices: [
      { id: "a", text: "3 Spalten, 4 Zeilen" },
      { id: "b", text: "3 Zeilen, 4 Spalten" },
      { id: "c", text: "3 Elemente insgesamt" },
    ],
    correctChoiceId: "b",
    explanation:
      "Erstes [] ist Anzahl Zeilen (array.length), zweites [] ist Spaltenzahl pro Zeile.",
  },
  {
    id: "t05-008",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "text",
    prompt: "Wie greifst du auf Zeile 2, Spalte 3 eines Arrays array zu? (0-basierter Index)",
    solution: "array[2][3]",
    explanation:
      "2D Zugriff: array[zeile][spalte].",
  },
  {
    id: "t05-009",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "mcq",
    prompt: "Welche Schleifenstruktur nutzt man typisch für 2D-Ausgabe?",
    choices: [
      { id: "a", text: "eine for-Schleife" },
      { id: "b", text: "zwei geschachtelte for-Schleifen" },
      { id: "c", text: "nur while-Schleifen" },
    ],
    correctChoiceId: "b",
    explanation:
      "Außen: Zeilen; innen: Spalten (array[i].length).",
  },
  {
    id: "t05-010",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "code",
    prompt: "Schreibe zwei geschachtelte for-Schleifen, die ein int[][] array zeilenweise ausgeben.",
    codeRules: {
      mustInclude: ["for", "array.length", "array[i].length", "System.out.print", "System.out.println"],
    },
    explanation:
      "Außen i über Zeilen, innen j über Spalten; Zeilenumbruch nach jeder Zeile.",
  },
  {
    id: "t05-011",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "code",
    prompt: "Erzeuge ein 2D-Array array mit m Zeilen und n Spalten und fülle es mit 1..m*n (wie im Tutorium).",
    codeRules: {
      mustInclude: ["new int[m][n]", "int w = 1", "w++", "array[i][j] = w"],
    },
    explanation:
      "Man zählt mit w hoch und setzt array[i][j] = w; danach w++;",
  },
  {
    id: "t05-012",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "code",
    prompt: "Berechne die Summe aller Elemente der ersten Zeile eines 2D-Arrays array.",
    codeRules: {
      mustInclude: ["int sum", "array[0].length", "sum +="],
    },
    explanation:
      "Nur über die Spalten der ersten Zeile laufen: for(i=0;i<array[0].length;i++) sum+=array[0][i];",
  },
  {
    id: "t05-013",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 3,
    type: "code",
    prompt:
      "Optional-Aufgabe: Gib die diagonalen Elemente array[i][i] aus. Das Array ist Rechteck (nicht zwingend Quadrat).",
    codeRules: {
      mustInclude: ["for", "i < array.length", "i < array[0].length", "array[i][i]"],
    },
    explanation:
      "Man läuft bis zur kleineren Kante: i < array.length && i < array[0].length.",
  },
  {
    id: "t05-014",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "mcq",
    prompt: "Welche Aussage stimmt über 2D-Arrays in Java?",
    choices: [
      { id: "a", text: "Ein 2D-Array ist immer ein perfektes Rechteck." },
      { id: "b", text: "Ein 2D-Array ist ein Array, das Arrays enthält." },
      { id: "c", text: "Ein 2D-Array kann keine unterschiedlichen Zeilenlängen haben." },
    ],
    correctChoiceId: "b",
    explanation:
      "int[][] bedeutet: Array von int[] (also ‘Array enthält Arrays’).",
  },

  // =========================================================
  // 3) Rekursion
  // =========================================================
  {
    id: "t05-015",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 1,
    type: "text",
    prompt: "Nenne die zwei Pflicht-Bestandteile einer rekursiven Methode.",
    solution: "abbruchbedingung und rekursiver aufruf",
    explanation:
      "1) Grundzustand/Abbruchbedingung, 2) rekursiver Aufruf (kleineres Teilproblem).",
  },
  {
    id: "t05-016",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "mcq",
    prompt: "Was ist die Abbruchbedingung in rekursiv(x) für Fakultät im Tutorium?",
    choices: [
      { id: "a", text: "if (x==1) return 1;" },
      { id: "b", text: "if (x==0) return 1;" },
      { id: "c", text: "if (x<0) return 0;" },
    ],
    correctChoiceId: "b",
    explanation:
      "Im Tutorium: if (x==0) return 1; else return x*rekursiv(x-1).",
  },
  {
    id: "t05-017",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "number",
    prompt: "Was ist rekursiv(4) bei Fakultät?",
    solution: 24,
    explanation:
      "4! = 4*3*2*1 = 24.",
  },
  {
    id: "t05-018",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "mcq",
    prompt: "Die Methode istdoppelt(arr, idx): Wann gibt sie false zurück?",
    choices: [
      { id: "a", text: "Wenn arr[idx] == arr[idx+1]" },
      { id: "b", text: "Wenn idx+1 >= arr.length" },
      { id: "c", text: "Wenn idx == 0" },
    ],
    correctChoiceId: "b",
    explanation:
      "Abbruch: wenn man am Ende angekommen ist und kein Paar mehr prüfen kann.",
  },
  {
    id: "t05-019",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 2,
    type: "mcq",
    prompt: "word = {'H','a','l','l','o'}. Was liefert istdoppelt(word,0)?",
    choices: [
      { id: "a", text: "true" },
      { id: "b", text: "false" },
    ],
    correctChoiceId: "a",
    explanation:
      "Es gibt 'l','l' direkt hintereinander → true.",
  },
  {
    id: "t05-020",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 3,
    type: "number",
    prompt:
      "Folge: a0=1, an = 3* a(n-1) - 1. Was ist a3?",
    solution: 14,
    explanation:
      "a0=1, a1=2, a2=5, a3=14.",
  },
  {
    id: "t05-021",
    sourceKind: "tutorium",
    sourceNo: 5,
    level: 3,
    type: "number",
    prompt:
      "Folge: a0=1, an = 3* a(n-1) - 1. Die Methode stoppt, wenn a>10000. Welcher Wert wird zurückgegeben?",
    solution: 29525,
    explanation:
      "…9842 ist noch <=10000, nächster Schritt ist 29525 > 10000 → Rückgabewert 29525.",
  },
];
