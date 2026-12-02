import React from "react";

// Kosakata: Arab, latin, arti, ikon, kategori, contoh, terjemahan.
const W = {
  mosque: ["مَسْجِدٌ", "Masjidun", "Masjid", "🕌", "Tempat", "الْمَسْجِدُ كَبِيرٌ", "Masjid itu besar."],
  dome: ["قُبَّةٌ", "Qubbatun", "Kubah", "🕌", "Benda", "الْقُبَّةُ جَمِيلَةٌ", "Kubah itu indah."],
  lake: ["بُحَيْرَةٌ", "Buhairatun", "Danau", "🏞️", "Alam", "الْبُحَيْرَةُ وَاسِعَةٌ", "Danau itu luas."],
  island: ["جَزِيرَةٌ", "Jaziratun", "Pulau", "🏝️", "Alam", "الْجَزِيرَةُ جَمِيلَةٌ", "Pulau itu indah."],
  house: ["بَيْتٌ", "Baitun", "Rumah", "🏠", "Tempat", "الْبَيْتُ كَبِيرٌ", "Rumah itu besar."],
  roof: ["سَقْفٌ", "Saqfun", "Atap", "🏠", "Benda", "السَّقْفُ عَالٍ", "Atap itu tinggi."],
  river: ["نَهْرٌ", "Nahrun", "Sungai", "🏞️", "Alam", "النَّهْرُ طَوِيلٌ", "Sungai itu panjang."],
  boat: ["قَارِبٌ", "Qaribun", "Perahu", "🛶", "Transportasi", "الْقَارِبُ صَغِيرٌ", "Perahu itu kecil."],
  mountain: ["جَبَلٌ", "Jabalun", "Gunung", "⛰️", "Alam", "الْجَبَلُ عَالٍ", "Gunung itu tinggi."],
  volcano: ["بُرْكَانٌ", "Burkanun", "Gunung berapi", "🌋", "Alam", "هٰذَا بُرْكَانٌ", "Ini gunung berapi."],
  smoke: ["دُخَانٌ", "Dukhanun", "Asap", "💨", "Alam", "الدُّخَانُ كَثِيفٌ", "Asap itu tebal."],
  bridge: ["جِسْرٌ", "Jisrun", "Jembatan", "🌉", "Tempat", "الْجِسْرُ طَوِيلٌ", "Jembatan itu panjang."],
  flower: ["زَهْرَةٌ", "Zahratun", "Bunga", "🌺", "Alam", "الزَّهْرَةُ جَمِيلَةٌ", "Bunga itu indah."],
  forest: ["غَابَةٌ", "Ghabatun", "Hutan", "🌳", "Alam", "الْغَابَةُ وَاسِعَةٌ", "Hutan itu luas."],
  elephant: ["فِيلٌ", "Filun", "Gajah", "🐘", "Hewan", "الْفِيلُ كَبِيرٌ", "Gajah itu besar."],
  animal: ["حَيَوَانٌ", "Hayawanun", "Hewan", "🐾", "Hewan", "هٰذَا حَيَوَانٌ", "Ini seekor hewan."],
  beach: ["شَاطِئٌ", "Syathi'un", "Pantai", "🏖️", "Alam", "الشَّاطِئُ جَمِيلٌ", "Pantai itu indah."],
  rock: ["صَخْرَةٌ", "Shakhratun", "Batu besar", "🪨", "Alam", "الصَّخْرَةُ كَبِيرَةٌ", "Batu besar itu besar."],
  sea: ["بَحْرٌ", "Bahrun", "Laut", "🌊", "Alam", "الْبَحْرُ وَاسِعٌ", "Laut itu luas."],
  monument: ["نُصْبٌ تِذْكَارِيٌّ", "Nushbun tidzkariyyun", "Monumen", "🗼", "Tempat", "هٰذَا نُصْبٌ تِذْكَارِيٌّ", "Ini sebuah monumen."],
  city: ["مَدِينَةٌ", "Madinatun", "Kota", "🏙️", "Tempat", "الْمَدِينَةُ كَبِيرَةٌ", "Kota itu besar."],
  instrument: ["آلَةٌ مُوسِيقِيَّةٌ", "Alatun musiqiyyatun", "Alat musik", "🎶", "Budaya", "هٰذِهِ آلَةٌ مُوسِيقِيَّةٌ", "Ini alat musik."],
  bamboo: ["خَيْزُرَانٌ", "Khaizuranun", "Bambu", "🎋", "Tumbuhan", "الْخَيْزُرَانُ طَوِيلٌ", "Bambu itu tinggi."],
  temple: ["مَعْبَدٌ", "Ma'badun", "Candi / tempat ibadah", "🏛️", "Tempat", "الْمَعْبَدُ قَدِيمٌ", "Tempat ibadah itu tua."],
  palace: ["قَصْرٌ", "Qashrun", "Istana", "🏰", "Tempat", "الْقَصْرُ جَمِيلٌ", "Istana itu indah."],
  cloth: ["قُمَاشٌ", "Qumasyun", "Kain", "🧵", "Benda", "الْقُمَاشُ نَاعِمٌ", "Kain itu lembut."],
  village: ["قَرْيَةٌ", "Qaryatun", "Desa", "🏡", "Tempat", "الْقَرْيَةُ جَمِيلَةٌ", "Desa itu indah."],
  lizard: ["سِحْلِيَّةٌ", "Sihliyyatun", "Kadal", "🦎", "Hewan", "السِّحْلِيَّةُ حَيَوَانٌ", "Kadal adalah hewan."],
  monkey: ["قِرْدٌ", "Qirdun", "Monyet", "🐒", "Hewan", "الْقِرْدُ فَوْقَ الشَّجَرَةِ", "Monyet berada di atas pohon."],
  tree: ["شَجَرَةٌ", "Syajaratun", "Pohon", "🌳", "Tumbuhan", "الشَّجَرَةُ طَوِيلَةٌ", "Pohon itu tinggi."],
  market: ["سُوقٌ", "Suqun", "Pasar", "🛍️", "Tempat", "السُّوقُ كَبِيرٌ", "Pasar itu besar."],
  fish: ["سَمَكٌ", "Samakun", "Ikan", "🐟", "Hewan", "السَّمَكُ فِي الْمَاءِ", "Ikan berada di air."],
  coral: ["شِعَابٌ مَرْجَانِيَّةٌ", "Syi'abun marjaniyyatun", "Terumbu karang", "🪸", "Alam", "الشِّعَابُ الْمَرْجَانِيَّةُ جَمِيلَةٌ", "Terumbu karang itu indah."],
  ship: ["سَفِينَةٌ", "Safinatun", "Kapal", "⛵", "Transportasi", "السَّفِينَةُ كَبِيرَةٌ", "Kapal itu besar."],
  whale: ["حُوتٌ", "Hutun", "Paus", "🐋", "Hewan", "الْحُوتُ كَبِيرٌ", "Paus itu besar."],
  nutmeg: ["جَوْزَةُ الطِّيبِ", "Jauzatuth-thib", "Pala", "🌰", "Rempah", "هٰذِهِ جَوْزَةُ الطِّيبِ", "Ini buah pala."],
  clove: ["قُرُنْفُلٌ", "Qurunfulun", "Cengkih", "🌿", "Rempah", "الْقُرُنْفُلُ مِنَ التَّوَابِلِ", "Cengkih termasuk rempah."],
  bird: ["طَائِرٌ", "Tha'irun", "Burung", "🐦", "Hewan", "الطَّائِرُ يَطِيرُ", "Burung itu terbang."],
  park: ["مُتَنَزَّهٌ", "Mutanazzahun", "Taman", "🌿", "Tempat", "الْمُتَنَزَّهُ وَاسِعٌ", "Taman itu luas."],
  snow: ["ثَلْجٌ", "Tsaljun", "Salju", "❄️", "Alam", "الثَّلْجُ أَبْيَضُ", "Salju itu putih."],
  valley: ["وَادٍ", "Wadin", "Lembah", "🏞️", "Alam", "الْوَادِي وَاسِعٌ", "Lembah itu luas."],
  water: ["مَاءٌ", "Ma'un", "Air", "💧", "Alam", "الْمَاءُ بَارِدٌ", "Air itu dingin."],
  bay: ["خَلِيجٌ", "Khalijun", "Teluk", "🌊", "Alam", "الْخَلِيجُ جَمِيلٌ", "Teluk itu indah."]
};

// ID provinsi mengikuti provinces.js pada proyek. Satu contoh ikon per provinsi.
const H = {
  "11": ["Masjid Raya Baiturrahman", "🕌", "Masjid bersejarah dengan kubah khas di Banda Aceh.", "mosque", "dome", "city"],
  "12": ["Danau Toba", "🏞️", "Danau vulkanik dengan Pulau Samosir di tengahnya.", "lake", "island", "water"],
  "13": ["Rumah Gadang", "🏠", "Rumah adat Minangkabau dengan atap bergonjong.", "house", "roof", "village"],
  "14": ["Sungai Siak", "🛶", "Sungai yang mengalir melalui Pekanbaru dan Siak.", "river", "boat", "water"],
  "15": ["Gunung Kerinci", "🌋", "Gunung berapi di kawasan Kerinci yang berada di perbatasan Jambi dan Sumatera Barat.", "mountain", "volcano", "forest"],
  "16": ["Jembatan Ampera", "🌉", "Jembatan ikonik di atas Sungai Musi, Palembang.", "bridge", "river", "city"],
  "17": ["Rafflesia arnoldii", "🌺", "Bunga raksasa yang menjadi salah satu ikon Bengkulu.", "flower", "forest", "tree"],
  "18": ["Way Kambas", "🐘", "Taman nasional yang dikenal dengan konservasi gajah Sumatera.", "elephant", "forest", "animal"],
  "19": ["Pantai Tanjung Tinggi", "🏖️", "Pantai Belitung dengan batu granit berukuran besar.", "beach", "rock", "sea"],
  "21": ["Pulau Bintan", "🏝️", "Pulau yang dikenal dengan wisata pantainya.", "island", "beach", "sea"],
  "31": ["Monumen Nasional", "🗼", "Monumen yang menjadi salah satu ikon Jakarta.", "monument", "city", "park"],
  "32": ["Angklung", "🎋", "Alat musik tradisional Sunda yang terbuat dari bambu.", "instrument", "bamboo", "tree"],
  "33": ["Candi Borobudur", "🏛️", "Candi Buddha bersejarah di Magelang.", "temple", "rock", "monument"],
  "34": ["Keraton Yogyakarta", "🏰", "Istana dan pusat budaya Kesultanan Yogyakarta.", "palace", "cloth", "city"],
  "35": ["Gunung Bromo", "🌋", "Gunung berapi yang terkenal dengan pemandangan matahari terbit.", "mountain", "volcano", "smoke"],
  "36": ["Budaya Baduy", "🏡", "Masyarakat adat di Lebak yang menjaga tradisi kehidupan setempat.", "village", "house", "forest"],
  "51": ["Tanah Lot", "🌊", "Pura di atas batu karang di pesisir Bali.", "temple", "sea", "rock"],
  "52": ["Gunung Rinjani", "⛰️", "Gunung berapi di Lombok dengan Danau Segara Anak.", "mountain", "volcano", "lake"],
  "53": ["Komodo", "🦎", "Kadal besar yang hidup di sejumlah pulau di Nusa Tenggara Timur.", "lizard", "island", "animal"],
  "61": ["Sungai Kapuas", "🏞️", "Sungai panjang yang menjadi bagian penting kehidupan di Kalimantan Barat.", "river", "boat", "water"],
  "62": ["Tanjung Puting", "🦧", "Taman nasional yang dikenal sebagai habitat orangutan.", "animal", "forest", "tree"],
  "63": ["Pasar Terapung", "🛶", "Tradisi jual beli menggunakan perahu di sungai.", "market", "boat", "river"],
  "64": ["Kepulauan Derawan", "🏝️", "Kepulauan yang dikenal dengan wisata bahari.", "island", "fish", "coral"],
  "65": ["Kawasan Mangrove Tarakan", "🌳", "Hutan bakau yang dapat dijumpai di pesisir Tarakan.", "forest", "tree", "sea"],
  "71": ["Bunaken", "🐠", "Kawasan taman nasional laut yang terkenal dengan terumbu karang.", "coral", "fish", "sea"],
  "72": ["Kepulauan Togean", "🏝️", "Kepulauan di Teluk Tomini yang dikenal dengan keindahan laut.", "island", "bay", "coral"],
  "73": ["Kapal Pinisi", "⛵", "Tradisi pembuatan kapal yang dikenal di Sulawesi Selatan.", "ship", "sea", "boat"],
  "74": ["Wakatobi", "🪸", "Kawasan kepulauan dan taman nasional laut.", "coral", "fish", "island"],
  "75": ["Hiu paus Botubarani", "🐋", "Perairan Botubarani dikenal dengan kemunculan hiu paus, yang sebenarnya merupakan ikan.", "fish", "sea", "water"],
  "76": ["Perahu Sandeq", "⛵", "Perahu layar tradisional masyarakat Mandar.", "boat", "sea", "ship"],
  "81": ["Kepulauan Banda", "🌰", "Kepulauan yang dikenal dengan sejarah perdagangan pala.", "nutmeg", "island", "sea"],
  "82": ["Cengkih Ternate", "🌿", "Cengkih merupakan bagian penting sejarah perdagangan rempah di Ternate.", "clove", "tree", "island"],
  "91": ["Danau Sentani", "🏞️", "Danau di dekat Jayapura yang dikenal dengan pemandangan alam dan budaya setempat.", "lake", "water", "boat"],
  "92": ["Pegunungan Arfak", "🐦", "Kawasan pegunungan dengan kekayaan hutan dan burung.", "mountain", "bird", "forest"],
  "93": ["Taman Nasional Wasur", "🌿", "Kawasan konservasi di Merauke dengan bentang lahan basah dan satwa liar.", "park", "bird", "animal"],
  "94": ["Puncak Jaya", "🏔️", "Puncak tinggi di Pegunungan Sudirman.", "mountain", "rock", "valley"],
  "95": ["Lembah Baliem", "🏞️", "Lembah pegunungan yang dikenal dengan alam dan budaya masyarakat setempat.", "valley", "mountain", "village"],
  "96": ["Raja Ampat", "🏝️", "Kepulauan yang terkenal dengan keanekaragaman hayati laut.", "island", "fish", "coral"]
};

export function getProvinceInfo(province, base) {
  const h = H[province.id];
  if (!h) return base;
  const words = h.slice(3).map(key => {
    const [arabic, latin, meaning, emoji, category, example, exampleMeaning] = W[key];
    return { id: `highlight-${province.id}-${key}`, arabic, latin, meaning, emoji, category, example, exampleMeaning };
  });
  const meanings = new Set(words.map(w => w.arabic));
  return { ...base, emoji: h[1], subtitle: `Mengenal ${h[0]}`, intro: h[2], words: [...words, ...base.words.filter(w => !meanings.has(w.arabic))] };
}

export default function ProvinceHighlight({ province }) {
  const h = H[province.id];
  if (!h) return null;
  return (
    <>
      <style>{`
        .ph-card { display:flex; align-items:center; gap:14px; margin:8px 12px 12px; padding:14px; border:1px solid #dce7da; border-radius:12px; background:linear-gradient(125deg,#edf4e9,#fff5e7); color:#244b3b; }
        .ph-card { animation:ph-enter .48s ease-out both; }
        .ph-art { flex:0 0 76px; height:76px; display:grid; place-items:center; border-radius:50%; background:#fffefa; font-size:43px; box-shadow:0 4px 12px #244b3b17; }
        .ph-art span { display:block; animation:ph-float 2.4s ease-in-out infinite; }
        .ph-copy { min-width:0; }
        .ph-copy small { color:#9a663b; font-size:10px; font-weight:800; letter-spacing:1px; }
        .ph-copy h4 { margin:5px 0; font-size:18px; line-height:1.2; }
        .ph-copy p { margin:0; color:#52695a; font-size:12px; line-height:1.5; }
        .ph-copy .ph-hint { margin-top:7px; font-weight:700; font-size:10px; }
        @keyframes ph-enter { from {opacity:0;transform:translateY(10px) scale(.97)} to {opacity:1;transform:translateY(0) scale(1)} }
        @keyframes ph-float { 0%,100% {transform:translateY(0)} 50% {transform:translateY(-5px)} }
        @media(prefers-reduced-motion:reduce) { .ph-card,.ph-art span { animation:none; } }
        @media(max-width:480px) { .ph-art {flex-basis:56px;height:56px;font-size:32px} .ph-copy h4 {font-size:15px} }
      `}</style>
      <article className="ph-card" key={province.id} aria-live="polite">
        <div className="ph-art" aria-hidden="true"><span>{h[1]}</span></div>
        <div className="ph-copy">
          <small>CIRI KHAS · {province.name.toUpperCase()}</small>
          <h4>{h[0]}</h4>
          <p>{h[2]}</p>
          <p className="ph-hint">Pelajari mufradat terkait di panel kosakata →</p>
        </div>
      </article>
    </>
  );
}
