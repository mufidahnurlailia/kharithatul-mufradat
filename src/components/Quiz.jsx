import { useMemo, useState } from "react";
import { Volume2, CheckCircle2, XCircle, RotateCcw, ArrowRight } from "lucide-react";
import { ALL_WORDS } from "../data/vocabulary";

function makeQuestions() {
  const pool = [...ALL_WORDS].sort(() => Math.random() - 0.5).slice(0, 8);
  return pool.map(word => {
    const distractors = ALL_WORDS.filter(item => item.meaning !== word.meaning)
      .sort(() => Math.random() - 0.5).slice(0, 3);
    return { word, options: [word, ...distractors].sort(() => Math.random() - 0.5) };
  });
}

export default function Quiz({ onSpeak }) {
  const [questions, setQuestions] = useState(makeQuestions);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const isCorrect = choice?.id === current?.word.id;

  function answer(option) {
    if (choice) return;
    setChoice(option);
    if (option.id === current.word.id) setScore(value => value + 1);
  }
  function next() {
    if (index === questions.length - 1) setFinished(true);
    else { setIndex(value => value + 1); setChoice(null); }
  }
  function restart() {
    setQuestions(makeQuestions()); setIndex(0); setChoice(null); setScore(0); setFinished(false);
  }

  if (finished) {
    return (
      <div className="quiz-result">
        <div className="result-medal">🏆</div>
        <span className="eyebrow">LATIHAN SELESAI</span>
        <h3>Bagus! Kamu sudah berlatih.</h3>
        <div className="result-score">{score}<small> / {questions.length}</small></div>
        <p>{score >= 7 ? "Luar biasa! Penguasaan kosakatamu sangat baik." : score >= 5 ? "Kerja bagus! Terus ulangi kosakata yang belum tepat." : "Jangan menyerah. Dengarkan dan pelajari kembali kosakatanya."}</p>
        <button className="button-primary" onClick={restart}><RotateCcw size={16}/> Ulangi kuis</button>
      </div>
    );
  }

  return (
    <div className="quiz-card">
      <div className="quiz-head">
        <div><span className="eyebrow">UJI PEMAHAMAN</span><h3>Seberapa banyak yang kamu ingat?</h3></div>
        <div className="quiz-count">{index + 1}<span> / {questions.length}</span></div>
      </div>
      <div className="quiz-progress"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
      <div className="quiz-question">
        <span className="question-label">Apa arti kosakata berikut?</span>
        <strong lang="ar" dir="rtl">{current.word.arabic}</strong>
        <small>{current.word.latin}</small>
        <button className="quiz-audio" onClick={() => onSpeak(current.word)}><Volume2 size={16}/> Dengarkan pelafalan</button>
      </div>
      <div className="quiz-options">
        {current.options.map((option, i) => {
          const selected = choice?.id === option.id;
          const correct = choice && option.id === current.word.id;
          return (
            <button key={`${option.id}-${i}`} className={`quiz-option ${correct ? "correct" : selected ? "wrong" : ""}`} onClick={() => answer(option)} disabled={!!choice}>
              <span className="option-letter">{String.fromCharCode(65 + i)}</span><span>{option.meaning}</span>
              {correct && <CheckCircle2 size={17}/>}
              {selected && !correct && <XCircle size={17}/>}
            </button>
          );
        })}
      </div>
      {choice && (
        <div className={`quiz-feedback ${isCorrect ? "good" : "bad"}`}>
          <div><b>{isCorrect ? "Jawaban benar!" : `Belum tepat. Jawabannya: ${current.word.meaning}`}</b><small>{current.word.arabic} · {current.word.latin}</small></div>
          <button onClick={next}>{index === questions.length - 1 ? "Lihat hasil" : "Berikutnya"} <ArrowRight size={15}/></button>
        </div>
      )}
    </div>
  );
}