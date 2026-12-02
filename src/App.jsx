import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, BookOpen, Check, ChevronDown, Compass, Headphones,
  Map, Menu, Search, Sparkles, Volume2, X, SlidersHorizontal, GraduationCap
} from "lucide-react";
import IndonesiaMap from "./components/IndonesiaMap";
import WordCard from "./components/WordCard";
import Quiz from "./components/Quiz";
import ProvinceHighlight, { getProvinceInfo, getProvinceArabic } from "./components/ProvinceHighlight";
import { PROVINCES, ISLAND_GROUPS } from "./data/provinces";
import { REGION_INFO, ALL_WORDS } from "./data/vocabulary";

const STORAGE_KEY = "khariithatul-mufradaat-learned";

export default function App() {
  const [activeProvince, setActiveProvince] = useState("32");
  const [provinceSearch, setProvinceSearch] = useState("");
  const [islandFilter, setIslandFilter] = useState("Semua wilayah");
  const [wordSearch, setWordSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [tab, setTab] = useState("jelajah");
  const [speechRate, setSpeechRate] = useState(0.85);
  const [voices, setVoices] = useState([]);
  const [speakingId, setSpeakingId] = useState(null);
  const [speechNotice, setSpeechNotice] = useState("");
  const [learned, setLearned] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
    catch { return []; }
  });
  const [mobileMenu, setMobileMenu] = useState(false);

  const active = PROVINCES.find(p => p.id === activeProvince) || PROVINCES[0];
  const info = getProvinceInfo(active, REGION_INFO[active.region]);

  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setSpeechNotice("Browser ini belum mendukung fitur suara otomatis.");
      return;
    }
    const updateVoices = () => setVoices(window.speechSynthesis.getVoices());
    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;
    return () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(learned));
  }, [learned]);

  const filteredProvinces = useMemo(() => PROVINCES.filter(p =>
    p.name.toLowerCase().includes(provinceSearch.toLowerCase()) &&
    (islandFilter === "Semua wilayah" || p.island === islandFilter)
  ), [provinceSearch, islandFilter]);

  const categories = useMemo(() => ["Semua", ...new Set(info.words.map(w => w.category))], [info]);
  const filteredWords = useMemo(() => info.words.filter(word =>
    `${word.arabic} ${word.latin} ${word.meaning}`.toLowerCase().includes(wordSearch.toLowerCase()) &&
    (category === "Semua" || word.category === category)
  ), [info, wordSearch, category]);

  function selectProvince(id) {
    setActiveProvince(id);
    setProvinceSearch("");
    setWordSearch("");
    setCategory("Semua");
  }

  function speak(word) {
    if (!("speechSynthesis" in window)) {
      setSpeechNotice("Fitur text-to-speech tidak tersedia pada browser ini.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word.arabic);
    utterance.lang = "ar-SA";
    utterance.rate = speechRate;
    utterance.pitch = 1;
    const arabicVoice = voices.find(voice => voice.lang?.toLowerCase().startsWith("ar"));
    if (arabicVoice) utterance.voice = arabicVoice;
    utterance.onstart = () => { setSpeakingId(word.id); setSpeechNotice(""); };
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => {
      setSpeakingId(null);
      setSpeechNotice("Suara Arab tidak tersedia di perangkat ini. Coba browser atau perangkat lain yang memiliki voice Bahasa Arab.");
    };
    setSpeakingId(word.id);
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeakingId(null);
  }

  function toggleLearned(id) {
    setLearned(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  }

  const currentRegionWords = ALL_WORDS.filter(w => w.region === active.region);
  const voiceAvailable = voices.some(voice => voice.lang?.toLowerCase().startsWith("ar"));

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#beranda" aria-label="Khariithatul Mufradaat">
          <span className="brand-symbol">خ</span>
          <span className="brand-copy"><b>خَرِيْطَةُ الْمُفْرَدَاتِ</b><small>KHARIITHATUL MUFRADAAT</small></span>
        </a>
        <nav className={mobileMenu ? "main-nav open" : "main-nav"}>
          <a href="#beranda" onClick={() => setMobileMenu(false)}>Beranda</a>
          <a href="#jelajahi" onClick={() => { setTab("jelajah"); setMobileMenu(false); }}>Jelajahi peta</a>
          <a href="#latihan" onClick={() => { setTab("kuis"); setMobileMenu(false); }}>Latihan</a>
          <a href="#tentang" onClick={() => setMobileMenu(false)}>Tentang</a>
        </nav>
        <a className="nav-action" href="#jelajahi" onClick={() => setTab("jelajah")}>Mulai belajar <ArrowRight size={15}/></a>
        <button className="mobile-menu-button" onClick={() => setMobileMenu(v => !v)} aria-label="Buka menu">{mobileMenu ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero-section" id="beranda">
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line"/> BELAJAR BAHASA ARAB DARI NUSANTARA</div>
            <h1>Jelajahi Indonesia.<br/><em>Temukan kata</em> dalam Arab.</h1>
            <p className="hero-description">Pilih provinsi di peta, kenali kosakata Bahasa Arab, lalu dengarkan cara pengucapannya. Satu perjalanan kecil untuk memperkaya bahasa dan mengenal Indonesia.</p>
            <div className="hero-actions">
              <a href="#jelajahi" className="button-primary">Jelajahi peta <ArrowDown size={16}/></a>
              <a href="#cara-belajar" className="button-text">Bagaimana cara belajar? <ArrowRight size={15}/></a>
            </div>
            <div className="hero-benefit">
              <span className="benefit-icon"><Headphones size={19}/></span>
              <span><b>Dengar dan ulangi</b><small>Pelafalan Arab langsung dari browser</small></span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow"/>
            <div className="visual-ring ring-a"/>
            <div className="visual-ring ring-b"/>
            <div className="archipelago-art" aria-label="Ilustrasi kepulauan Indonesia">
              <span className="land land-1"/><span className="land land-2"/><span className="land land-3"/>
              <span className="land land-4"/><span className="land land-5"/><span className="land land-6"/>
              <span className="land land-7"/><span className="land land-8"/><span className="land land-9"/>
            </div>
            <div className="floating-vocab">
              <small>KOSAKATA PILIHAN</small>
              <strong lang="ar" dir="rtl">جَبَلٌ</strong>
              <span>Jabalun · Gunung</span>
              <button onClick={() => speak(REGION_INFO.sumatra.words[0])}><Volume2 size={14}/> Dengarkan</button>
            </div>
            <div className="floating-location"><Compass size={16}/><span>38 provinsi Indonesia</span></div>
            <div className="visual-caption">Bahasa, budaya, dan geografi dalam satu perjalanan.</div>
          </div>
        </section>

        <section className="numbers-band">
          <div><strong>38</strong><span>Provinsi untuk dijelajahi</span></div>
          <div><strong>7</strong><span>Kelompok wilayah</span></div>
          <div><strong>{ALL_WORDS.length}</strong><span>Contoh kosakata awal</span></div>
          <div><strong><Volume2 size={22}/></strong><span>Suara text-to-speech</span></div>
        </section>

        <section className="explore-section section-wrap" id="jelajahi">
          <div className="section-intro">
            <div><div className="eyebrow">PETA PEMBELAJARAN</div><h2>Pilih wilayah,<br/><em>mulai petualangan.</em></h2></div>
            <p>Ketuk provinsi pada peta atau cari namanya melalui daftar. Setiap provinsi terhubung dengan tema kosakata wilayahnya.</p>
          </div>

          <div className="explore-tabs">
            <button className={tab === "jelajah" ? "active" : ""} onClick={() => setTab("jelajah")}><Map size={16}/> Peta & kosakata</button>
            <button className={tab === "kuis" ? "active" : ""} onClick={() => setTab("kuis")}><GraduationCap size={17}/> Kuis kosakata</button>
          </div>

          {tab === "jelajah" ? (
            <div className="explore-grid">
              <aside className="province-sidebar">
                <div className="sidebar-title"><div><b>Daftar provinsi</b><small>Pilih salah satu wilayah</small></div><span>38</span></div>
                <label className="search-field"><Search size={16}/><input value={provinceSearch} onChange={e => setProvinceSearch(e.target.value)} placeholder="Cari provinsi..."/></label>
                <div className="island-filter">
                  <SlidersHorizontal size={14}/>
                  <select value={islandFilter} onChange={e => setIslandFilter(e.target.value)}>
                    {ISLAND_GROUPS.map(group => <option key={group}>{group}</option>)}
                  </select>
                  <ChevronDown size={14}/>
                </div>
                <div className="province-list">
                  {filteredProvinces.map(province => (
                    <button key={province.id} className={activeProvince === province.id ? "province-item selected" : "province-item"} onClick={() => selectProvince(province.id)}>
                      <span className="province-code">{province.id}</span><span style={{   flex: 1,   display: "flex",   flexDirection: "column",   gap: "4px",   textAlign: "center" }}>   <strong lang="ar" dir="rtl"     style={{fontSize: "19px", lineHeight: 1.6}}>     {getProvinceArabic(province)}   </strong>   <small lang="id"     style={{fontSize: "11px", opacity: 0.8}}>     {province.name}   </small> </span>{activeProvince === province.id && <Check size={15}/>}
                    </button>
                  ))}
                  {filteredProvinces.length === 0 && <div className="no-results">Provinsi tidak ditemukan.</div>}
                </div>
                <div className="sidebar-foot"><span className="status-dot"/> Data wilayah administrasi Indonesia</div>
              </aside>

              <div className="map-column">
                <div className="map-heading"><div><b>Peta Indonesia</b><small>Pilih provinsi untuk melihat materi</small></div><span className="map-hint"><span/> Peta interaktif</span></div>
                <ProvinceHighlight key={active.id} province={active}/>
<IndonesiaMap activeProvince={activeProvince} onSelect={selectProvince}/>
              </div>

              <aside className="learning-panel">
                <div className="selected-region">
                  <div className="selected-icon">{info.emoji}</div>
                  <div><span className="eyebrow">PROVINSI TERPILIH</span><h3>{active.name}</h3><p>{active.island}</p></div>
                </div>
                <div className="region-theme"><Sparkles size={14}/>{info.subtitle}</div>
                <p className="region-intro">{info.intro}</p>
                <div className="panel-divider"/>
                <div className="vocab-heading"><div><b>Kosakata wilayah</b><small>{info.words.length} kosakata tersedia</small></div><span>{info.words.length.toString().padStart(2,"0")}</span></div>
                <label className="search-field word-search"><Search size={15}/><input value={wordSearch} onChange={e => setWordSearch(e.target.value)} placeholder="Cari kata Arab / arti..."/></label>
                <div className="category-row">
                  {categories.map(item => <button key={item} className={category === item ? "category-chip active" : "category-chip"} onClick={() => setCategory(item)}>{item}</button>)}
                </div>
                <div className="word-grid">
                  {filteredWords.map(word => (
                    <WordCard key={word.id} word={word} onSpeak={speak} speaking={speakingId === word.id} learned={learned.includes(word.id)} onLearned={toggleLearned}/>
                  ))}
                  {filteredWords.length === 0 && <div className="no-results">Kosakata tidak ditemukan.</div>}
                </div>
                {speechNotice && <div className="speech-notice">{speechNotice}</div>}
                <div className="speech-settings">
                  <div><span><Volume2 size={15}/> Pengaturan suara</span><small>{voiceAvailable ? "Voice Arab tersedia di perangkat" : "Voice Arab mengikuti dukungan perangkat"}</small></div>
                  <label><span>Kecepatan</span><b>{speechRate.toFixed(2)}×</b></label>
                  <input type="range" min="0.6" max="1.2" step="0.05" value={speechRate} onChange={e => setSpeechRate(Number(e.target.value))}/>
                  {speakingId && <button className="stop-speech" onClick={stopSpeech}>■ Berhenti berbicara</button>}
                </div>
              </aside>
            </div>
          ) : (
            <div id="latihan" className="quiz-area">
              <Quiz onSpeak={speak}/>
              <div className="quiz-side-note"><div className="quiz-side-icon"><BookOpen size={23}/></div><h3>Belajar sedikit demi sedikit.</h3><p>Jawab pertanyaan berdasarkan kosakata yang sudah kamu pelajari. Kuis dibuat langsung di browser dan tidak mengirimkan nilai ke server.</p><div className="quiz-local-note"><Check size={14}/> Progres tersimpan di perangkat ini</div></div>
            </div>
          )}
        </section>

        <section className="how-section" id="cara-belajar">
          <div className="section-wrap">
            <div className="center-intro"><div className="eyebrow">BELAJAR DENGAN MUDAH</div><h2>Tiga langkah kecil,<br/><em>kemajuan besar.</em></h2><p>Mulai dari mengenali wilayah, memahami arti kata, hingga menirukan pelafalannya.</p></div>
            <div className="steps-grid">
              <article className="step-card"><span className="step-number">01</span><div className="step-icon"><Map size={22}/></div><h3>Pilih provinsi</h3><p>Jelajahi peta Indonesia atau cari provinsi melalui daftar yang tersedia.</p></article>
              <article className="step-card"><span className="step-number">02</span><div className="step-icon"><BookOpen size={22}/></div><h3>Pelajari kosakata</h3><p>Baca tulisan Arab berharakat, transliterasi, arti, dan contoh kalimat.</p></article>
              <article className="step-card"><span className="step-number">03</span><div className="step-icon"><Headphones size={22}/></div><h3>Dengarkan suara</h3><p>Tekan tombol dengarkan, tirukan pelafalannya, lalu tandai kata yang sudah dikuasai.</p></article>
            </div>
          </div>
        </section>

        <section className="closing-section" id="tentang">
          <div className="closing-mark">خ</div>
          <div><span className="eyebrow">KHARIITHATUL MUFRADAAT</span><h2>Setiap tempat punya cerita.<br/><em>Setiap kata membuka dunia.</em></h2><p>Media belajar kosakata Bahasa Arab melalui peta interaktif Indonesia.</p></div>
          <a className="button-primary" href="#jelajahi">Mulai menjelajah <ArrowRight size={16}/></a>
        </section>
      </main>

      <footer className="footer">
        <div><b>خَرِيْطَةُ الْمُفْرَدَاتِ</b><span>© 2026 Khariithatul Mufradaat</span></div>
        <p>Dibuat untuk belajar Bahasa Arab dengan cara yang lebih dekat.</p>
      </footer>
    </div>
  );
}
