import { Question } from "./questions";

const normalize = (s: string) => {
  return (s ?? "")
    .toLowerCase()
    .trim()
    // Umlaute vereinheitlichen
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    // Satzzeichen entfernen
    .replace(/[.,!?;:()"]/g, "")
    // Mehrfachspaces reduzieren
    .replace(/\s+/g, " ");
};


export function checkAnswer(q: Question, userInput: string) {
  if (q.type === "number") {
    const n = Number(userInput);
    if (Number.isNaN(n)) return { ok: false, message: "Bitte eine Zahl eingeben." };
    const tol = q.tolerance ?? 0;
    const ok = Math.abs(n - Number(q.solution)) <= tol;
    return ok
      ? { ok: true, message: "Richtig ✅" }
      : { ok: false, message: `Falsch ❌ (richtig: ${q.solution})` };
  }

  if (q.type === "text") {
  const expected = normalize(String(q.solution ?? ""));
  const given = normalize(userInput);

  // ✅ leere Eingabe immer falsch
  if (!given) return { ok: false, message: "Bitte eine Antwort eingeben." };

  // ✅ tolerant: exakter Treffer ODER expected als Teilstring ODER umgekehrt
  const ok =
    given === expected ||
    given.includes(expected) ||
    expected.includes(given);

  return ok
    ? { ok: true, message: "Richtig ✅" }
    : { ok: false, message: `Fast ❌ (Erwartet etwa: "${q.solution}")` };
}



  if (q.type === "mcq") {
    const ok = userInput === q.correctChoiceId;
    return ok ? { ok: true, message: "Richtig ✅" } : { ok: false, message: "Falsch ❌" };
  }

  if (q.type === "code") {
    const code = userInput ?? "";
    const rules = q.codeRules ?? {};
    const errors: string[] = [];

    for (const s of rules.mustInclude ?? []) {
      if (!code.includes(s)) errors.push(`Fehlt: "${s}"`);
    }
    for (const s of rules.mustNotInclude ?? []) {
      if (code.includes(s)) errors.push(`Darf nicht enthalten: "${s}"`);
    }
    for (const r of rules.mustMatchRegex ?? []) {
      const re = new RegExp(r, "m");
      if (!re.test(code)) errors.push(`Regex nicht erfüllt: /${r}/`);
    }

    if (errors.length === 0) return { ok: true, message: "Sieht korrekt aus ✅ (Regel-Check bestanden)" };
    return { ok: false, message: "Noch nicht ganz ❌", details: errors };
  }

  return { ok: false, message: "Unbekannter Aufgabentyp." };
}
