import { useMemo, useState } from "react";
import { PROVINCES } from "../data/provinces";
import { REGION_INFO } from "../data/vocabulary";
import { getProvinceInfo } from "./ProvinceHighlight";

const MODES = [
  {id:"ar", icon:"🔤", title:"Tebak arti", desc:"Arab → Indonesia"},
  {id:"id", icon:"✍️", title:"Tebak bahasa Arab", desc:"Indonesia → Arab"},
  {id:"mix", icon:"🧭", title:"Misi campuran", desc:"Dua arah terjemahan"}
];
const KEY = "khariithatul-quiz-best-v2";
const arabicKey = s => String(s || "").normalize("NFC").replace(/[\u064B-\u065F\u0670\u0640]/g, "").trim();
const meaningKey = s => String(s || "").trim().toLocaleLowerCase("id");
function unique(words) {
  const ar = new Set(), id = new Set();
  return words.filter(w => {
    const a = arabicKey(w.arabic), m = meaningKey(w.meaning);
    if (!a || !m || ar.has(a) || id.has(m)) return false;
    ar.add(a); id.add(m); return true;
  });
}
function shuffle(items) {
  const a = [...items];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function makeQuestions(pool, all, count, mode) {
  return shuffle(pool).slice(0,count).map((word,i) => {
    const candidates = unique(shuffle([...pool,...all]).filter(w => arabicKey(w.arabic)!==arabicKey(word.arabic) && meaningKey(w.meaning)!==meaningKey(word.meaning)));
    const options = shuffle([word,...candidates.slice(0,3)]);
    return {word,options,direction:mode==="mix" ? (i%2===0?"ar":"id") : mode};
  });
}
function getBest(key) {
  try {return Number(JSON.parse(localStorage.getItem(KEY)||"{}")[key]) || 0;} catch {return 0;}
}
function saveBest(key,value) {
  try {const data=JSON.parse(localStorage.getItem(KEY)||"{}"); data[key]=Math.max(Number(data[key])||0,value); localStorage.setItem(KEY,JSON.stringify(data));} catch {}
}

const css = `
.mq2{--g:#234c3a;--m:#53745d;--line:#dfe7db;--paper:#fcfaf3;color:#243e30;width:100%;min-width:0;box-sizing:border-box;background:#fffefa;border:1px solid var(--line);border-radius:24px;padding:clamp(16px,3vw,32px);font-family:inherit;overflow:hidden;align-self:start}
.mq2 *{box-sizing:border-box}.mq2 button,.mq2 select{font:inherit}.mq2 button{cursor:pointer}.mq2 button:focus-visible,.mq2 select:focus-visible{outline:3px solid #c49b5b;outline-offset:3px}.mq2 button:disabled{cursor:default}.mq2 h2,.mq2 h3,.mq2 p{margin:0}.mq2 h2{font-size:clamp(24px,4vw,36px);line-height:1.16}.mq2 h3{font-size:21px;line-height:1.3}.mq2 .mq-muted{color:#5b6c60;font-size:14px;line-height:1.6}.mq2 .mq-hero{background:linear-gradient(125deg,#204936,#45674d);color:#fff8e6;padding:26px;border-radius:18px;position:relative;overflow:hidden;margin-bottom:24px}.mq2 .mq-hero:after{content:'خ';font-size:140px;position:absolute;right:10px;bottom:-44px;color:#fff;opacity:.07;pointer-events:none}.mq2 .mq-tag{font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#9a713e}.mq2 .mq-hero .mq-tag{color:#eacb98}.mq2 .mq-hero p{margin-top:10px;color:#e7efe2;max-width:45ch;line-height:1.55}.mq2 .mq-field{display:grid;gap:7px;margin:18px 0}.mq2 .mq-field label,.mq2 .mq-label{font-size:13px;font-weight:800;color:#365744}.mq2 select{width:100%;border:1px solid var(--line);background:white;border-radius:12px;padding:12px;color:var(--g)}.mq2 .mq-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin:10px 0 20px}.mq2 .mq-mode{display:grid;gap:6px;text-align:left;background:#fff;border:1px solid var(--line);border-radius:15px;padding:14px;color:var(--g);transition:transform .18s,background .18s,border-color .18s}.mq2 .mq-mode:hover{transform:translateY(-3px)}.mq2 .mq-mode.active,.mq2 .mq-chip.active{background:#eaf2e6;border-color:#688b70;box-shadow:inset 0 0 0 1px #688b70}.mq2 .mq-mode span:first-child{font-size:27px}.mq2 .mq-mode small{color:#5b6c60}.mq2 .mq-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.mq2 .mq-chip{border:1px solid var(--line);border-radius:30px;padding:8px 16px;background:white;color:var(--g)}.mq2 .mq-primary,.mq2 .mq-secondary{border:0;border-radius:12px;padding:13px 18px;font-weight:800;transition:transform .18s,filter .18s}.mq2 .mq-primary{background:var(--g);color:white}.mq2 .mq-secondary{background:#eaf0e6;color:var(--g)}.mq2 .mq-primary:hover,.mq2 .mq-secondary:hover{filter:brightness(1.08);transform:translateY(-2px)}.mq2 .mq-primary:disabled{opacity:.45;transform:none}.mq2 .mq-wide{width:100%;margin-top:18px}.mq2 .mq-between{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.mq2 .mq-track{height:9px;border-radius:20px;background:#e6ece1;overflow:hidden;margin:16px 0}.mq2 .mq-track span{display:block;height:100%;background:linear-gradient(90deg,#668d6c,#c8a063);border-radius:20px;transition:width .4s ease}.mq2 .mq-stat{background:#f0f4eb;padding:8px 12px;border-radius:12px;font-size:13px;font-weight:800}.mq2 .mq-question{background:linear-gradient(145deg,#eef4e9,#fff5df);border-radius:18px;padding:24px 12px;text-align:center;display:grid;justify-items:center;gap:13px}.mq2 .mq-word{font-size:clamp(26px,5vw,48px);line-height:1.65;color:var(--g);overflow-wrap:anywhere}.mq2 .mq-word[lang=ar],.mq2 .mq-ar{font-family:'Noto Naskh Arabic','Amiri',serif}.mq2 .mq-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:15px}.mq2 .mq-opt{border:1px solid var(--line);border-radius:13px;text-align:left;background:white;padding:14px;display:flex;align-items:center;gap:10px;color:var(--g);min-width:0;min-height:62px;transition:background .2s,transform .2s}.mq2 .mq-opt:not(:disabled):hover{background:#edf4e9;transform:translateY(-2px)}.mq2 .mq-opt .mq-letter{flex:0 0 26px;width:26px;height:26px;display:grid;place-items:center;background:#edf1e9;border-radius:8px;font-size:12px;font-weight:800}.mq2 .mq-opt .mq-answer{flex:1;overflow-wrap:anywhere}.mq2 .mq-opt .mq-ar{font-size:25px;text-align:center;line-height:1.6}.mq2 .mq-opt.right{background:#e4f2e1;border-color:#60936b;animation:mq2pop .3s ease}.mq2 .mq-opt.wrong{background:#fbe9e6;border-color:#c57c72;animation:mq2shake .35s ease}.mq2 .mq-feedback{padding:16px;background:#eaf2e6;border-radius:14px;margin-top:16px;display:grid;gap:9px}.mq2 .mq-feedback.bad{background:#f8eee5}.mq2 .mq-result{text-align:center;display:grid;gap:14px;justify-items:center}.mq2 .mq-medal{font-size:65px;animation:mq2pop .55s ease}.mq2 .mq-score{font-size:52px;font-weight:900;color:var(--g);line-height:1}.mq2 .mq-review{margin-top:24px;display:grid;gap:10px}.mq2 .mq-review-item{border:1px solid var(--line);border-radius:14px;padding:14px;display:grid;gap:7px}.mq2 .mq-fade{animation:mq2in .35s ease both}@keyframes mq2in{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}@keyframes mq2pop{0%{transform:scale(.85)}65%{transform:scale(1.045)}100%{transform:scale(1)}}@keyframes mq2shake{25%,75%{transform:translateX(-4px)}50%{transform:translateX(4px)}}@media(max-width:560px){.mq2 .mq-options{grid-template-columns:1fr}.mq2 .mq-hero{padding:20px}.mq2 .mq-opt{min-height:50px}.mq2 .mq-modes{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.mq2 *{animation:none!important;transition:none!important}}
`;

export default function Quiz({onSpeak}) {
  const groups = useMemo(() => PROVINCES.map(p=>({province:p,words:unique(getProvinceInfo(p,REGION_INFO[p.region]).words)})),[]);
  const all = useMemo(()=>unique(groups.flatMap(g=>g.words)),[groups]);
  const [scope,setScope]=useState("all");
  const [mode,setMode]=useState("mix");
  const [count,setCount]=useState(8);
  const [phase,setPhase]=useState("setup");
  const [questions,setQuestions]=useState([]);
  const [index,setIndex]=useState(0);
  const [history,setHistory]=useState([]);
  const [showReview,setShowReview]=useState(false);
  const pool=scope==="all"?all:groups.find(g=>g.province.id===scope)?.words || [];
  const total=Math.min(count,pool.length);
  const recordKey=`${scope}-${mode}-${total}`;
  const best=getBest(recordKey);
  const regionName=scope==="all"?"Seluruh Indonesia":PROVINCES.find(p=>p.id===scope)?.name;
  const score=history.filter(a=>a.correct).length;
  const current=questions[index];
  const picked=history[index];
  function start(source=pool){
    setQuestions(makeQuestions(source,all,count,mode));setIndex(0);setHistory([]);setShowReview(false);setPhase("play");
  }
  function answer(option){
    if(picked)return;
    setHistory(old=>old.length!==index?old:[...old,{question:current,option,correct:option.id===current.word.id}]);
  }
  function next(){
    if(!picked)return;
    if(index===questions.length-1){if(questions.length===total)saveBest(recordKey,Math.round(score/questions.length*100));setPhase("result");}
    else setIndex(i=>i+1);
  }
  const listen=w=>{if(typeof onSpeak==="function")onSpeak(w);};
  return <section className="mq2" aria-label="Misi Mufradat Nusantara"><style>{css}</style>
    {phase==="setup" && <div className="mq-fade">
      <div className="mq-hero"><div className="mq-tag">✦ Tantangan bahasa Arab</div><h2>Misi Mufradat<br/>Nusantara</h2><p>Setiap provinsi punya cerita. Buktikan berapa banyak kosakata yang sudah kamu ingat!</p></div>
      <div className="mq-field"><label htmlFor="mq2-province">1. Pilih wilayah petualangan</label><select id="mq2-province" value={scope} onChange={e=>setScope(e.target.value)}><option value="all">🌏 Seluruh Indonesia</option>{groups.map(g=><option key={g.province.id} value={g.province.id}>{g.province.name}</option>)}</select><small className="mq-muted">{pool.length} kosakata unik tersedia untuk latihan.</small></div>
      <div className="mq-label">2. Pilih jenis tantangan</div><div className="mq-modes">{MODES.map(m=><button type="button" key={m.id} className={`mq-mode ${mode===m.id?"active":""}`} aria-pressed={mode===m.id} onClick={()=>setMode(m.id)}><span>{m.icon}</span><b>{m.title}</b><small>{m.desc}</small></button>)}</div>
      <div className="mq-label">3. Jumlah soal</div><div className="mq-row" style={{marginTop:10}}>{[5,8,10,15].map(n=><button type="button" key={n} className={`mq-chip ${count===n?"active":""}`} aria-pressed={count===n} onClick={()=>setCount(n)}>{n} soal</button>)}</div>
      <p className="mq-muted" style={{marginTop:12}}>Soal yang akan muncul: {total}. {count>pool.length?"Disesuaikan dengan jumlah kosakata wilayah. ":""}Rekor terbaik: {best}%.</p>
      <button type="button" className="mq-primary mq-wide" disabled={!total || all.length<4} onClick={()=>start()}>Mulai petualangan →</button>
    </div>}
    {phase==="play" && current && <div>
      <div className="mq-between"><div><div className="mq-tag">{regionName}</div><h3>Misi {index+1} dari {questions.length}</h3></div><div className="mq-stat">⭐ {score} benar</div></div>
      <div className="mq-track" role="progressbar" aria-label="Soal dijawab" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={history.length}><span style={{width:`${history.length/questions.length*100}%`}}/></div>
      <div className="mq-fade" key={index}>
        <div className="mq-question"><div className="mq-tag">{current.direction==="ar"?"Apa arti kata berikut?":"Apa bahasa Arabnya?"}</div><strong className="mq-word" lang={current.direction==="ar"?"ar":"id"} dir={current.direction==="ar"?"rtl":"ltr"}>{current.direction==="ar"?current.word.arabic:current.word.meaning}</strong>{current.direction==="ar"&&<button type="button" className="mq-secondary" onClick={()=>listen(current.word)}>🔊 Dengarkan</button>}</div>
        <div className="mq-options">{current.options.map((w,i)=>{const right=!!picked&&w.id===current.word.id;const wrong=!!picked&&w.id===picked.option.id&&!right;return <button type="button" key={`${w.id}-${i}`} className={`mq-opt ${right?"right":wrong?"wrong":""}`} disabled={!!picked} onClick={()=>answer(w)}><span className="mq-letter">{String.fromCharCode(65+i)}</span><span className={`mq-answer ${current.direction==="id"?"mq-ar":""}`} lang={current.direction==="id"?"ar":"id"} dir={current.direction==="id"?"rtl":"ltr"}>{current.direction==="id"?w.arabic:w.meaning}</span>{right?"✓":wrong?"✕":""}</button>;})}</div>
        {picked&&<div className={`mq-feedback ${picked.correct?"":"bad"}`} role="status"><b>{picked.correct?"🎉 Mumtaz! Jawabanmu benar!":"Belum tepat. Yuk, ingat lagi!"}</b><div><b lang="ar" dir="rtl" className="mq-ar" style={{fontSize:23}}>{current.word.arabic}</b> — {current.word.meaning}</div><small>{current.word.latin}</small>{current.word.example&&<div><span className="mq-ar" lang="ar" dir="rtl" style={{fontSize:20}}>{current.word.example}</span><p className="mq-muted">{current.word.exampleMeaning}</p></div>}<div className="mq-row"><button type="button" className="mq-secondary" onClick={()=>listen(current.word)}>🔊 Pelafalan</button><button type="button" className="mq-primary" onClick={next}>{index+1===questions.length?"Lihat hasil":"Soal berikutnya"} →</button></div></div>}
      </div>
      <button type="button" className="mq-secondary" style={{marginTop:18}} onClick={()=>setPhase("setup")}>← Kembali ke menu</button>
    </div>}
    {phase==="result" && <div className="mq-fade">
      <div className="mq-result"><div className="mq-medal">{score===questions.length?"🏆":score/questions.length>=.7?"🌟":"🌱"}</div><div className="mq-tag">Misi selesai</div><h2>{score===questions.length?"Mumtaz!":score/questions.length>=.7?"Ahsanta! Bagus sekali!":"Teruslah berlatih!"}</h2><div className="mq-score">{Math.round(score/questions.length*100)}%</div><p className="mq-muted">{regionName} · {score} dari {questions.length} jawaban benar</p><div className="mq-row"><span className="mq-stat">✓ Benar: {score}</span><span className="mq-stat">✕ Belum tepat: {questions.length-score}</span></div><div className="mq-row"><button type="button" className="mq-primary" onClick={()=>start()}>↻ Main lagi</button><button type="button" className="mq-secondary" onClick={()=>setPhase("setup")}>Pilih misi lain</button></div>{score<questions.length&&<button type="button" className="mq-secondary" onClick={()=>setShowReview(v=>!v)} aria-expanded={showReview}>{showReview?"Tutup pembahasan":"Pelajari jawaban yang salah"}</button>}</div>
      {showReview&&<div className="mq-review"><h3>Catatan belajar</h3>{history.filter(a=>!a.correct).map((a,i)=><div className="mq-review-item" key={i}><b lang="ar" dir="rtl" className="mq-ar" style={{fontSize:26}}>{a.question.word.arabic}</b><div>Arti: <b>{a.question.word.meaning}</b></div><p className="mq-muted">Jawabanmu: {a.question.direction==="ar"?a.option.meaning:a.option.arabic}</p>{a.question.word.example&&<div><span lang="ar" dir="rtl" className="mq-ar">{a.question.word.example}</span><p className="mq-muted">{a.question.word.exampleMeaning}</p></div>}<button type="button" className="mq-secondary" onClick={()=>listen(a.question.word)}>🔊 Dengarkan lagi</button></div>)}</div>}
    </div>}
  </section>;
}
