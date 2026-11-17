import { Volume2, Check, Bookmark } from "lucide-react";

export default function WordCard({ word, onSpeak, speaking, learned, onLearned }) {
  return (
    <article className={`word-card ${learned ? "is-learned" : ""}`}>
      <div className="word-card-top">
        <span className="word-emoji">{word.emoji}</span>
        <button
          className={`learn-toggle ${learned ? "active" : ""}`}
          onClick={() => onLearned(word.id)}
          aria-label={learned ? "Tandai belum dipelajari" : "Tandai sudah dipelajari"}
          title={learned ? "Sudah dipelajari" : "Tandai sudah dipelajari"}
        >
          {learned ? <Check size={15} /> : <Bookmark size={15} />}
        </button>
      </div>
      <div className="arabic-word" lang="ar" dir="rtl">{word.arabic}</div>
      <div className="word-latin">{word.latin}</div>
      <div className="word-meaning">{word.meaning}</div>
      <div className="word-card-bottom">
        <span className="word-category">{word.category}</span>
        <button className={`speak-button ${speaking ? "speaking" : ""}`} onClick={() => onSpeak(word)} aria-label={`Dengarkan ${word.meaning}`}>
          <Volume2 size={16} />
          <span>{speaking ? "Berbicara..." : "Dengarkan"}</span>
        </button>
      </div>
      <div className="word-example">
        <span lang="ar" dir="rtl">{word.example}</span>
        <small>{word.exampleMeaning}</small>
      </div>
    </article>
  );
}