"use client";

import { useMemo, useState } from "react";
import { QUESTIONS, Question } from "../lib/questions";
import { checkAnswer } from "../lib/checkers";

function pickRandom<T>(arr: T[], exclude?: T) {
  const pool = exclude ? arr.filter((x) => x !== exclude) : arr;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function Home() {
  // Falls QUESTIONS leer wäre, vermeiden wir Crash
  const [q, setQ] = useState<Question>(() => QUESTIONS[0]);

  // ✅ fehlten bei dir:
  const [input, setInput] = useState<string>("");
  const [result, setResult] = useState<any>(null);

  // Filter (B)
  const [sourceKind, setSourceKind] = useState<string>("all"); // tutorium/uebung/all
  const [sourceNo, setSourceNo] = useState<string>("all"); // "7" oder "all"
  const [level, setLevel] = useState<string>("all");
  const [type, setType] = useState<string>("all");

  const filteredPool = useMemo(() => {
    return QUESTIONS.filter((x) =>
      (sourceKind === "all" ? true : x.sourceKind === sourceKind) &&
      (sourceNo === "all" ? true : String(x.sourceNo) === sourceNo) &&
      (level === "all" ? true : String(x.level) === level) &&
      (type === "all" ? true : x.type === type)
    );
  }, [sourceKind, sourceNo, level, type]);

  const similarPool = useMemo(() => {
    return QUESTIONS.filter(
      (x) =>
        x.sourceKind === q.sourceKind &&
        x.sourceNo === q.sourceNo &&
        x.level === q.level &&
        x.type === q.type
    );
  }, [q.sourceKind, q.sourceNo, q.level, q.type]);

  function onCheck() {
    setResult(checkAnswer(q, input));
  }

  function onNextSimilar() {
    const next = similarPool.length > 1 ? pickRandom(similarPool, q) : q;
    setQ(next);
    setInput("");
    setResult(null);
  }

  function onNewQuestion() {
    const pool = filteredPool.length ? filteredPool : QUESTIONS;
    const next = pickRandom(pool);
    setQ(next);
    setInput("");
    setResult(null);
  }

  // Sicherheitsfallback falls QUESTIONS wirklich leer ist
  if (!q) {
    return (
      <main style={{ maxWidth: 900, margin: "40px auto", padding: 16, fontFamily: "system-ui" }}>
        <h1>InfTech Trainer</h1>
        <p>Keine Fragen vorhanden. Bitte fülle lib/questions.ts.</p>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: 16, fontFamily: "system-ui" }}>
      <h1>InfTech Trainer</h1>

      <div style={{ opacity: 0.7, marginBottom: 18 }}>
        Quelle: <b>{q.sourceKind} {q.sourceNo}</b>
        {q.sourceTitle ? <> · <b>{q.sourceTitle}</b></> : null}
        {" "}· Level: <b>{q.level}</b> · Type: <b>{q.type}</b>
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
        <label>
          Quelle{" "}
          <select value={sourceKind} onChange={(e) => setSourceKind(e.target.value)}>
            <option value="all">alle</option>
            <option value="tutorium">Tutorium</option>
            <option value="uebung">Übung</option>
          </select>
        </label>

        <label>
          Nummer{" "}
          <select value={sourceNo} onChange={(e) => setSourceNo(e.target.value)}>
            <option value="all">alle</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={String(n)}>{n}</option>
            ))}
          </select>
        </label>

        <label>
          Level{" "}
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="all">alle</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </label>

        <label>
          Typ{" "}
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">alle</option>
            <option value="number">Zahl</option>
            <option value="text">Text</option>
            <option value="mcq">MC</option>
            <option value="code">Code</option>
          </select>
        </label>

        <button onClick={onNewQuestion} style={{ padding: "8px 12px", borderRadius: 10 }}>
          Neue Frage
        </button>
      </div>

      <section style={{ border: "1px solid #ddd", borderRadius: 14, padding: 16 }}>
        <h2 style={{ marginTop: 0 }}>{q.prompt}</h2>

        {q.type === "mcq" ? (
          <div style={{ display: "grid", gap: 10 }}>
            {q.choices?.map((c) => (
              <label key={c.id} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <input
                  type="radio"
                  name="mcq"
                  value={c.id}
                  checked={input === c.id}
                  onChange={(e) => setInput(e.target.value)}
                />
                <span>{c.text}</span>
              </label>
            ))}
          </div>
        ) : q.type === "code" ? (
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Java-Code hier einfügen…"
            style={{
              width: "100%",
              minHeight: 240,
              padding: 12,
              borderRadius: 12,
              border: "1px solid #ccc",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          />
        ) : (
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onCheck();
            }}
            inputMode={q.type === "number" ? "numeric" : "text"}
            placeholder="Deine Antwort…"
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 12,
              border: "1px solid #ccc",
              fontSize: 16,
            }}
          />
        )}

        <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
          <button onClick={onCheck} style={{ padding: "10px 14px", borderRadius: 12 }}>
            Überprüfen
          </button>
          <button onClick={onNextSimilar} style={{ padding: "10px 14px", borderRadius: 12 }}>
            Eine weitere Frage wie diese
          </button>
        </div>

        {result && (
          <div
            style={{
              marginTop: 14,
              background: "#f6f6f6",
              color: "#111",
              padding: 12,
              borderRadius: 12,
            }}
          >
            <div>
              <b>{result.message}</b>
            </div>

            {/* ❌ Wenn Eingabe leer war → keine Erklärung anzeigen */}
            {result.message === "Bitte eine Antwort eingeben." ? null : (
              <>
                {/* Details für Code */}
                {result.details?.length ? (
                  <ul>
                    {result.details.map((d: string, i: number) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                ) : null}

                {/* Erklärung nur wenn wirklich geprüft */}
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontWeight: 600 }}>Erklärung:</div>
                  <div>{q.explanation}</div>

                  {q.hint ? (
                    <div style={{ marginTop: 8, opacity: 0.8 }}>
                      Tipp: {q.hint}
                    </div>
                  ) : null}
                </div>
              </>
            )}
  </div>
)}

      </section>
    </main>
  );
}
