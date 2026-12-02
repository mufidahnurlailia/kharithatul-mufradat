import React, { useEffect, useRef, useState } from "react";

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


// Judul artikel spesifik; foto diambil dari Wikimedia Commons, bukan AI.
const ARTICLES = {
  11:["Masjid Raya Baiturrahman","Baiturrahman Grand Mosque"],12:["Danau Toba","Lake Toba"],13:["Rumah gadang","Rumah Gadang"],14:["Sungai Siak","Siak River"],15:["Gunung Kerinci","Mount Kerinci"],16:["Jembatan Ampera","Ampera Bridge"],17:["Rafflesia arnoldii","Rafflesia arnoldii"],18:["Taman Nasional Way Kambas","Way Kambas National Park"],19:["Pantai Tanjung Tinggi","Tanjung Tinggi Beach"],21:["Pulau Bintan","Bintan Island"],31:["Monumen Nasional","National Monument (Indonesia)"],32:["Angklung","Angklung"],33:["Borobudur","Borobudur"],34:["Keraton Ngayogyakarta Hadiningrat","Kraton Ngayogyakarta Hadiningrat"],35:["Gunung Bromo","Mount Bromo"],36:["Suku Badui","Baduy people"],51:["Tanah Lot","Tanah Lot"],52:["Gunung Rinjani","Mount Rinjani"],53:["Komodo","Komodo dragon"],61:["Sungai Kapuas","Kapuas River"],62:["Taman Nasional Tanjung Puting","Tanjung Puting National Park"],63:["Pasar terapung Lok Baintan","Lok Baintan floating market"],64:["Kepulauan Derawan","Derawan Islands"],65:["Kawasan Konservasi Mangrove dan Bekantan","Mangrove and Proboscis Monkey Conservation Area"],71:["Taman Nasional Bunaken","Bunaken National Park"],72:["Kepulauan Togean","Togian Islands"],73:["Pinisi","Pinisi"],74:["Taman Nasional Wakatobi","Wakatobi National Park"],75:["Botubarani","Botubarani"],76:["Sandeq","Sandeq"],81:["Kepulauan Banda","Banda Islands"],82:["Cengkih","Clove"],91:["Danau Sentani","Lake Sentani"],92:["Pegunungan Arfak","Arfak Mountains"],93:["Taman Nasional Wasur","Wasur National Park"],94:["Puncak Jaya","Puncak Jaya"],95:["Lembah Baliem","Baliem Valley"],96:["Kepulauan Raja Ampat","Raja Ampat Islands"]
};
// Empat judul berkas telah diperiksa pada halaman Wikimedia Commons.
const CURATED = {12:"Danau Toba dari Samosir.jpg",35:"Matahari Terbit di Gunung Bromo, Jawa Timur, Indonesia.jpg",51:"TanahLot.jpg",93:"TN Wasur.jpg"};
const STORIES = {
  11:"Bayangkan berdiri di halaman masjid dengan kubah yang menjulang. Mari kenali bagian-bagian bangunan ini dalam bahasa Arab sambil mengenal warisan sejarah Aceh.",
  12:"Bayangkan kamu sedang menatap hamparan air dari tepi Danau Toba. Di tengah danau terdapat Pulau Samosir. Bisakah kamu menyebut danau, pulau, dan air dalam bahasa Arab?",
  13:"Lihat bentuk atap yang melengkung seperti tanduk. Rumah Gadang mengajak kita mengenal arsitektur Minangkabau melalui kosakata rumah, atap, dan desa.",
  14:"Ayo bayangkan menyusuri aliran Sungai Siak dengan perahu. Perjalanan ini mengenalkan kosakata tentang sungai, perahu, dan air.",
  15:"Bayangkan mendaki menuju puncak Gunung Kerinci, melewati pepohonan dan menikmati bentang alam pegunungan. Mari belajar menyebut gunung dan hutan.",
  16:"Bayangkan melintasi Jembatan Ampera sambil memandang Sungai Musi. Jembatan ini menjadi pintu masuk untuk belajar kosakata tentang kota dan sungai.",
  17:"Bagaimana rasanya menemukan bunga raksasa saat menjelajahi hutan? Rafflesia mengajak kita mengenal keunikan tumbuhan Indonesia dan kosakata alam.",
  18:"Mari bertualang mengenal gajah Sumatera di habitatnya. Bayangkan mengamati satwa dari jarak aman sambil mempelajari kata gajah, hutan, dan hewan.",
  19:"Batu-batu granit besar menghiasi pesisir Belitung. Bayangkan berjalan di tepi laut sambil mencari tiga objek yang bisa kamu sebut dalam bahasa Arab.",
  21:"Bayangkan menikmati angin laut di Pulau Bintan. Dari pulau hingga pantai, ada banyak benda dan tempat yang bisa menjadi kosakata baru.",
  31:"Ayo jelajahi salah satu monumen paling dikenal di Jakarta. Bayangkan berjalan di sekitarnya sambil mempelajari kata monumen, kota, dan taman.",
  32:"Pernah mendengar angklung dimainkan bersama? Bambu dapat menjadi alat musik yang menarik. Mari kenali bahan dan benda yang berkaitan dengan angklung.",
  33:"Bayangkan mengamati susunan batu di Candi Borobudur. Bangunan bersejarah ini menjadi awal petualangan kosakata tentang candi, batu, dan monumen.",
  34:"Mari mengenal kehidupan budaya Keraton Yogyakarta. Bayangkan berjalan di lingkungan istana sambil menemukan kosakata tentang istana, kain, dan kota.",
  35:"Bayangkan menyaksikan matahari terbit dari kawasan Bromo. Bentang pegunungan dan gunung berapi mengajak kita mengenal kosakata alam dalam bahasa Arab.",
  36:"Mari mengenal tradisi masyarakat Baduy dengan sikap menghormati aturan adat. Bayangkan melihat lingkungan desa dan rumah, lalu pelajari nama-namanya.",
  51:"Bayangkan suara ombak di pesisir Tanah Lot. Pura yang berdiri di atas batu karang ini mengajak kita mempelajari kata tempat ibadah, laut, dan batu.",
  52:"Bayangkan perjalanan mendaki Rinjani dan melihat Danau Segara Anak. Tiga kosakata alam akan menemani petualanganmu di Lombok.",
  53:"Ayo kenali komodo, kadal besar yang hidup di beberapa pulau Nusa Tenggara Timur. Mari belajar menyebut kadal, pulau, dan hewan tanpa mengganggu satwa.",
  61:"Bayangkan menyusuri Sungai Kapuas dengan perahu. Sungai menjadi bagian dari kehidupan masyarakat, sekaligus tempat belajar kosakata tentang air.",
  62:"Bayangkan mengamati orangutan dari tempat yang aman di kawasan konservasi. Petualangan ini mengajak kita mengenal hutan, pohon, dan satwa.",
  63:"Bagaimana rasanya berbelanja dari atas perahu? Pasar terapung memperkenalkan kegiatan jual beli dengan latar sungai dan kosakata yang dekat dengan kehidupan.",
  64:"Bayangkan menjelajahi laut di Kepulauan Derawan. Mari kenali pulau, ikan, dan terumbu karang sambil mengingat pentingnya menjaga ekosistem laut.",
  65:"Bayangkan menyusuri kawasan bakau di Tarakan. Pohon-pohon di pesisir mengajak kita mengenal hutan, pohon, dan laut dalam bahasa Arab.",
  71:"Ayo bayangkan mengamati dunia bawah laut Bunaken. Ikan dan terumbu karang menjadi teman belajar kita sambil mengenal pentingnya menjaga laut.",
  72:"Mari menjelajahi kepulauan di Teluk Tomini lewat imajinasi. Sebutkan pulau, teluk, dan terumbu karang dalam bahasa Arab.",
  73:"Bayangkan kapal berlayar di atas laut. Tradisi Pinisi memperkenalkan keterampilan pembuatan kapal dan kosakata transportasi perairan.",
  74:"Bayangkan melihat ikan berenang di sekitar terumbu karang Wakatobi. Mari kenali kehidupan laut melalui kata-kata bahasa Arab.",
  75:"Tahukah kamu bahwa hiu paus termasuk ikan, bukan paus? Perairan Botubarani menjadi awal untuk belajar tentang ikan, laut, dan air.",
  76:"Bayangkan perahu Sandeq melaju dengan bantuan angin. Perahu layar tradisional Mandar mengajak kita mengenal kosakata tentang perairan.",
  81:"Bayangkan aroma pala dari Kepulauan Banda. Rempah ini punya kaitan dengan sejarah perdagangan; mari belajar kata pala, pulau, dan laut.",
  82:"Ayo kenali cengkih, rempah yang berkaitan dengan sejarah Ternate. Mulai dari pohon hingga pulau, ada tiga kosakata baru untuk dipelajari.",
  91:"Bayangkan melihat perahu di Danau Sentani. Bentang air di sekitar Jayapura mengajak kita belajar menyebut danau, air, dan perahu.",
  92:"Bayangkan mendengarkan suara burung di antara pepohonan Pegunungan Arfak. Mari kenali kata gunung, burung, dan hutan.",
  93:"Bayangkan menjelajahi lahan basah Merauke dan melihat burung air di antara rawa serta padang savana. Wasur juga menjadi tempat singgah burung migran dari Australia dan Selandia Baru. Yuk, kenali kosakata alam dan satwa sambil belajar menjaga habitatnya!",
  94:"Bayangkan memandang puncak tinggi di Pegunungan Sudirman. Perjalanan imajinatif ini mengajak kita menyebut gunung, batu, dan lembah.",
  95:"Bayangkan pemandangan lembah yang dikelilingi pegunungan. Lembah Baliem mengajak kita mengenal bentang alam dan kehidupan masyarakat dengan penuh rasa hormat.",
  96:"Bayangkan gugusan pulau di tengah laut Raja Ampat. Di bawah permukaan air ada kehidupan laut yang mengagumkan. Mari kenali kata pulau, ikan, dan terumbu karang."
};

// Nama provinsi, judul dokumentasi, dan narasi dalam bahasa Arab.
const ARABIC = {
  "11": [
    "آتْشِيه",
    "مَسْجِدُ بَيْتِ الرَّحْمَنِ الْكَبِيرُ",
    "تَخَيَّلْ أَنَّكَ تَقِفُ فِي سَاحَةِ مَسْجِدٍ تَرْتَفِعُ فَوْقَهُ الْقِبَابُ. هَيَّا نَتَعَرَّفُ عَلَى أَجْزَاءِ هَذَا الْمَبْنَى بِاللُّغَةِ الْعَرَبِيَّةِ، وَنَكْتَشِفُ التُّرَاثَ التَّارِيخِيَّ لِآتْشِيه."
  ],
  "12": [
    "سُومَطْرَة الشَّمَالِيَّة",
    "بُحَيْرَةُ تُوبَا",
    "تَخَيَّلْ أَنَّكَ تَنْظُرُ إِلَى الْمِيَاهِ الْوَاسِعَةِ مِنْ شَاطِئِ بُحَيْرَةِ تُوبَا. وَفِي وَسَطِ الْبُحَيْرَةِ تَقَعُ جَزِيرَةُ سَامُوسِير. هَلْ تَسْتَطِيعُ أَنْ تُسَمِّيَ الْبُحَيْرَةَ وَالْجَزِيرَةَ وَالْمَاءَ بِاللُّغَةِ الْعَرَبِيَّةِ؟"
  ],
  "13": [
    "سُومَطْرَة الْغَرْبِيَّة",
    "بَيْتُ غَادَانْغ",
    "اُنْظُرْ إِلَى شَكْلِ السَّقْفِ الْمُنْحَنِي كَالْقُرُونِ. يَدْعُونَا بَيْتُ غَادَانْغ إِلَى التَّعَرُّفِ عَلَى عِمَارَةِ مِينَانْغْكَابَاوْ مِنْ خِلَالِ مُفْرَدَاتِ الْبَيْتِ وَالسَّقْفِ وَالْقَرْيَةِ."
  ],
  "14": [
    "رِيَاوْ",
    "نَهْرُ سِيَاك",
    "هَيَّا نَتَخَيَّلُ أَنَّنَا نَسِيرُ بِالْقَارِبِ فِي نَهْرِ سِيَاك. تُعَرِّفُنَا هَذِهِ الرِّحْلَةُ عَلَى مُفْرَدَاتِ النَّهْرِ وَالْقَارِبِ وَالْمَاءِ."
  ],
  "15": [
    "جَامْبِي",
    "جَبَلُ كِيرِينْتْشِي",
    "تَخَيَّلْ أَنَّكَ تَصْعَدُ نَحْوَ قِمَّةِ جَبَلِ كِيرِينْتْشِي، وَتَمُرُّ بَيْنَ الْأَشْجَارِ وَتَسْتَمْتِعُ بِالْمَنَاظِرِ الْجَبَلِيَّةِ. هَيَّا نَتَعَلَّمُ كَيْفَ نُسَمِّي الْجَبَلَ وَالْغَابَةَ."
  ],
  "16": [
    "سُومَطْرَة الْجَنُوبِيَّة",
    "جِسْرُ أَمْبِيرَا",
    "تَخَيَّلْ أَنَّكَ تَعْبُرُ جِسْرَ أَمْبِيرَا وَأَنْتَ تَنْظُرُ إِلَى نَهْرِ مُوسِي. هَذَا الْجِسْرُ مَدْخَلٌ لِتَعَلُّمِ مُفْرَدَاتِ الْمَدِينَةِ وَالنَّهْرِ."
  ],
  "17": [
    "بِنْغْكُولُو",
    "زَهْرَةُ رَافْلِيسِيَا أَرْنُولْدِي",
    "كَيْفَ يَكُونُ شُعُورُكَ عِنْدَمَا تَجِدُ زَهْرَةً عِمْلَاقَةً أَثْنَاءَ اسْتِكْشَافِ الْغَابَةِ؟ تَدْعُونَا رَافْلِيسِيَا إِلَى التَّعَرُّفِ عَلَى تَمَيُّزِ النَّبَاتَاتِ الْإِنْدُونِيسِيَّةِ وَمُفْرَدَاتِ الطَّبِيعَةِ."
  ],
  "18": [
    "لَامْبُونْغ",
    "مُتَنَزَّهُ وَايْ كَامْبَاس الْوَطَنِيُّ",
    "هَيَّا نَتَعَرَّفُ عَلَى فِيلِ سُومَطْرَة فِي مَوْطِنِهِ الطَّبِيعِيِّ. تَخَيَّلْ أَنَّكَ تُرَاقِبُ الْحَيَوَانَاتِ مِنْ مَسَافَةٍ آمِنَةٍ، وَتَتَعَلَّمُ كَلِمَاتِ الْفِيلِ وَالْغَابَةِ وَالْحَيَوَانِ."
  ],
  "19": [
    "جُزُرُ بَانْغْكَا بِلِيتُونْغ",
    "شَاطِئُ تَانْجُونْغ تِينْغِي",
    "تُزَيِّنُ صُخُورُ الْغْرَانِيتِ الْكَبِيرَةُ سَاحِلَ بِلِيتُونْغ. تَخَيَّلْ أَنَّكَ تَمْشِي عَلَى شَاطِئِ الْبَحْرِ وَتَبْحَثُ عَنْ ثَلَاثَةِ أَشْيَاءَ تَسْتَطِيعُ أَنْ تُسَمِّيَهَا بِاللُّغَةِ الْعَرَبِيَّةِ."
  ],
  "21": [
    "جُزُرُ رِيَاوْ",
    "جَزِيرَةُ بِنْتَان",
    "تَخَيَّلْ أَنَّكَ تَسْتَمْتِعُ بِنَسِيمِ الْبَحْرِ فِي جَزِيرَةِ بِنْتَان. مِنَ الْجَزِيرَةِ إِلَى الشَّاطِئِ، هُنَاكَ أَشْيَاءُ وَأَمَاكِنُ كَثِيرَةٌ يُمْكِنُ أَنْ تُصْبِحَ مُفْرَدَاتٍ جَدِيدَةً."
  ],
  "31": [
    "جَاكَرْتَا (الْعَاصِمَة)",
    "النُّصْبُ التِّذْكَارِيُّ الْوَطَنِيُّ",
    "هَيَّا نَسْتَكْشِفُ أَحَدَ أَشْهَرِ النُّصُبِ التِّذْكَارِيَّةِ فِي جَاكَرْتَا. تَخَيَّلْ أَنَّكَ تَتَجَوَّلُ حَوْلَهُ وَتَتَعَلَّمُ كَلِمَاتِ النُّصْبِ التِّذْكَارِيِّ وَالْمَدِينَةِ وَالْمُتَنَزَّهِ."
  ],
  "32": [
    "جَاوَة الْغَرْبِيَّة",
    "آلَةُ الْأَنْغْكْلُونْغ",
    "هَلْ سَمِعْتَ آلَةَ الْأَنْغْكْلُونْغ وَهِيَ تُعْزَفُ ضِمْنَ مَجْمُوعَةٍ؟ يُمْكِنُ أَنْ يَتَحَوَّلَ الْخَيْزُرَانُ إِلَى آلَةٍ مُوسِيقِيَّةٍ رَائِعَةٍ. هَيَّا نَتَعَرَّفُ عَلَى الْمَوَادِّ وَالْأَشْيَاءِ الْمُرْتَبِطَةِ بِهَا."
  ],
  "33": [
    "جَاوَة الْوُسْطَى",
    "مَعْبَدُ بُورُوبُودُور",
    "تَخَيَّلْ أَنَّكَ تَتَأَمَّلُ تَرْتِيبَ الْحِجَارَةِ فِي مَعْبَدِ بُورُوبُودُور. هَذَا الْمَبْنَى التَّارِيخِيُّ بِدَايَةُ رِحْلَةٍ لِتَعَلُّمِ مُفْرَدَاتِ الْمَعْبَدِ وَالصَّخْرَةِ وَالنُّصْبِ التِّذْكَارِيِّ."
  ],
  "34": [
    "يُوغْيَاكَارْتَا (الْمِنْطَقَة الْخَاصَّة)",
    "قَصْرُ يُوغْيَاكَارْتَا",
    "هَيَّا نَتَعَرَّفُ عَلَى الْحَيَاةِ الثَّقَافِيَّةِ فِي قَصْرِ يُوغْيَاكَارْتَا. تَخَيَّلْ أَنَّكَ تَتَجَوَّلُ فِي مُحِيطِ الْقَصْرِ وَتَكْتَشِفُ مُفْرَدَاتِ الْقَصْرِ وَالْقُمَاشِ وَالْمَدِينَةِ."
  ],
  "35": [
    "جَاوَة الشَّرْقِيَّة",
    "جَبَلُ بُرُومُو",
    "تَخَيَّلْ أَنَّكَ تُشَاهِدُ شُرُوقَ الشَّمْسِ مِنْ مِنْطَقَةِ جَبَلِ بُرُومُو. تَدْعُونَا الْمَنَاظِرُ الْجَبَلِيَّةُ وَالْبَرَاكِينُ إِلَى التَّعَرُّفِ عَلَى مُفْرَدَاتِ الطَّبِيعَةِ بِاللُّغَةِ الْعَرَبِيَّةِ."
  ],
  "36": [
    "بَانْتِن",
    "ثَقَافَةُ شَعْبِ بَادُويْ",
    "هَيَّا نَتَعَرَّفُ عَلَى تَقَالِيدِ شَعْبِ بَادُويْ مَعَ احْتِرَامِ عَادَاتِهِ. تَخَيَّلْ أَنَّكَ تُشَاهِدُ بِيئَةَ الْقَرْيَةِ وَالْبُيُوتَ، ثُمَّ تَتَعَلَّمُ أَسْمَاءَهَا."
  ],
  "51": [
    "بَالِي",
    "مَعْبَدُ تَانَاهْ لُوت",
    "تَخَيَّلْ صَوْتَ الْأَمْوَاجِ عَلَى سَاحِلِ تَانَاهْ لُوت. يَدْعُونَا هَذَا الْمَعْبَدُ الْقَائِمُ عَلَى صَخْرَةٍ إِلَى تَعَلُّمِ كَلِمَاتِ الْمَعْبَدِ وَالْبَحْرِ وَالصَّخْرَةِ."
  ],
  "52": [
    "نُوسَا تِنْغَارَا الْغَرْبِيَّة",
    "جَبَلُ رِينْجَانِي",
    "تَخَيَّلْ رِحْلَةَ صُعُودِ جَبَلِ رِينْجَانِي وَرُؤْيَةَ بُحَيْرَةِ سِيغَارَا أَنَاك. سَتُرَافِقُكَ ثَلَاثُ مُفْرَدَاتٍ عَنِ الطَّبِيعَةِ فِي رِحْلَتِكَ فِي لُومْبُوك."
  ],
  "53": [
    "نُوسَا تِنْغَارَا الشَّرْقِيَّة",
    "تِنِّينُ كُومُودُو",
    "هَيَّا نَتَعَرَّفُ عَلَى تِنِّينِ كُومُودُو، وَهُوَ سِحْلِيَّةٌ كَبِيرَةٌ تَعِيشُ فِي بَعْضِ جُزُرِ نُوسَا تِنْغَارَا الشَّرْقِيَّةِ. لِنَتَعَلَّمْ كَلِمَاتِ السِّحْلِيَّةِ وَالْجَزِيرَةِ وَالْحَيَوَانِ دُونَ إِزْعَاجِ الْحَيَوَانَاتِ."
  ],
  "61": [
    "كَالِيمَانْتَان الْغَرْبِيَّة",
    "نَهْرُ كَابُوَاس",
    "تَخَيَّلْ أَنَّكَ تَسِيرُ بِالْقَارِبِ فِي نَهْرِ كَابُوَاس. النَّهْرُ جُزْءٌ مِنْ حَيَاةِ السُّكَّانِ، وَهُوَ أَيْضًا مَكَانٌ لِتَعَلُّمِ مُفْرَدَاتٍ مُرْتَبِطَةٍ بِالْمَاءِ."
  ],
  "62": [
    "كَالِيمَانْتَان الْوُسْطَى",
    "مُتَنَزَّهُ تَانْجُونْغ بُوتِينْغ الْوَطَنِيُّ",
    "تَخَيَّلْ أَنَّكَ تُرَاقِبُ إِنْسَانَ الْغَابِ مِنْ مَكَانٍ آمِنٍ فِي مِنْطَقَةِ الْحِمَايَةِ. تَدْعُونَا هَذِهِ الْمُغَامَرَةُ إِلَى التَّعَرُّفِ عَلَى الْغَابَةِ وَالْأَشْجَارِ وَالْحَيَوَانَاتِ."
  ],
  "63": [
    "كَالِيمَانْتَان الْجَنُوبِيَّة",
    "السُّوقُ الْعَائِمُ",
    "كَيْفَ يَكُونُ شُعُورُكَ عِنْدَمَا تَتَسَوَّقُ مِنْ فَوْقِ الْقَارِبِ؟ يُعَرِّفُنَا السُّوقُ الْعَائِمُ بِالْبَيْعِ وَالشِّرَاءِ فِي النَّهْرِ وَبِمُفْرَدَاتٍ قَرِيبَةٍ مِنْ حَيَاتِنَا الْيَوْمِيَّةِ."
  ],
  "64": [
    "كَالِيمَانْتَان الشَّرْقِيَّة",
    "جُزُرُ دِيرَاوَان",
    "تَخَيَّلْ أَنَّكَ تَسْتَكْشِفُ الْبَحْرَ فِي جُزُرِ دِيرَاوَان. هَيَّا نَتَعَرَّفُ عَلَى الْجَزِيرَةِ وَالسَّمَكِ وَالشِّعَابِ الْمَرْجَانِيَّةِ، وَنَتَذَكَّرُ أَهَمِّيَّةَ حِمَايَةِ النِّظَامِ الْبِيئِيِّ الْبَحْرِيِّ."
  ],
  "65": [
    "كَالِيمَانْتَان الشَّمَالِيَّة",
    "غَابَاتُ الْمَانْغْرُوف فِي تَارَاكَان",
    "تَخَيَّلْ أَنَّكَ تَتَجَوَّلُ فِي مِنْطَقَةِ أَشْجَارِ الْمَانْغْرُوف فِي تَارَاكَان. تَدْعُونَا أَشْجَارُ السَّاحِلِ إِلَى التَّعَرُّفِ عَلَى الْغَابَةِ وَالشَّجَرَةِ وَالْبَحْرِ بِاللُّغَةِ الْعَرَبِيَّةِ."
  ],
  "71": [
    "سُولَاوِيسِي الشَّمَالِيَّة",
    "مُتَنَزَّهُ بُونَاكِين الْبَحْرِيُّ",
    "هَيَّا نَتَخَيَّلُ أَنَّنَا نُرَاقِبُ عَالَمَ مَا تَحْتَ الْمَاءِ فِي بُونَاكِين. الْأَسْمَاكُ وَالشِّعَابُ الْمَرْجَانِيَّةُ تُرَافِقُنَا فِي التَّعَلُّمِ، وَنَحْنُ نَتَعَرَّفُ عَلَى أَهَمِّيَّةِ حِمَايَةِ الْبَحْرِ."
  ],
  "72": [
    "سُولَاوِيسِي الْوُسْطَى",
    "جُزُرُ تُوغِيَان",
    "هَيَّا نَسْتَكْشِفُ جُزُرَ خَلِيجِ تُومِينِي فِي خَيَالِنَا. سَمِّ الْجَزِيرَةَ وَالْخَلِيجَ وَالشِّعَابَ الْمَرْجَانِيَّةَ بِاللُّغَةِ الْعَرَبِيَّةِ."
  ],
  "73": [
    "سُولَاوِيسِي الْجَنُوبِيَّة",
    "سَفِينَةُ فِينِيسِي",
    "تَخَيَّلْ سَفِينَةً تُبْحِرُ فَوْقَ الْمَاءِ. يُعَرِّفُنَا تَقْلِيدُ فِينِيسِي بِمَهَارَاتِ صِنَاعَةِ السُّفُنِ وَمُفْرَدَاتِ النَّقْلِ الْمَائِيِّ."
  ],
  "74": [
    "سُولَاوِيسِي الْجَنُوبِيَّة الشَّرْقِيَّة",
    "جُزُرُ وَاكَاتُوبِي",
    "تَخَيَّلْ أَنَّكَ تُشَاهِدُ الْأَسْمَاكَ تَسْبَحُ حَوْلَ الشِّعَابِ الْمَرْجَانِيَّةِ فِي وَاكَاتُوبِي. هَيَّا نَتَعَرَّفُ عَلَى الْحَيَاةِ الْبَحْرِيَّةِ مِنْ خِلَالِ الْكَلِمَاتِ الْعَرَبِيَّةِ."
  ],
  "75": [
    "غُورُونْتَالُو",
    "الْقِرْشُ الْحُوتِيُّ فِي بُوتُوبَارَانِي",
    "هَلْ تَعْلَمُ أَنَّ الْقِرْشَ الْحُوتِيَّ مِنَ الْأَسْمَاكِ وَلَيْسَ مِنَ الْحِيتَانِ؟ مِيَاهُ بُوتُوبَارَانِي بِدَايَةٌ لِتَعَلُّمِ كَلِمَاتِ السَّمَكِ وَالْبَحْرِ وَالْمَاءِ."
  ],
  "76": [
    "سُولَاوِيسِي الْغَرْبِيَّة",
    "قَارِبُ سَانْدِيق الشِّرَاعِيُّ",
    "تَخَيَّلْ قَارِبَ سَانْدِيق يَنْدَفِعُ بِقُوَّةِ الرِّيَاحِ. يَدْعُونَا هَذَا الْقَارِبُ الشِّرَاعِيُّ التَّقْلِيدِيُّ لِشَعْبِ مَانْدَار إِلَى تَعَلُّمِ مُفْرَدَاتٍ مُرْتَبِطَةٍ بِالْمِيَاهِ."
  ],
  "81": [
    "مَالُوكُو",
    "جُزُرُ بَانْدَا",
    "تَخَيَّلْ رَائِحَةَ جَوْزَةِ الطِّيبِ مِنْ جُزُرِ بَانْدَا. لِهَذَا النَّوْعِ مِنَ التَّوَابِلِ صِلَةٌ بِتَارِيخِ التِّجَارَةِ؛ هَيَّا نَتَعَلَّمُ كَلِمَاتِ جَوْزَةِ الطِّيبِ وَالْجَزِيرَةِ وَالْبَحْرِ."
  ],
  "82": [
    "مَالُوكُو الشَّمَالِيَّة",
    "الْقُرُنْفُلُ فِي تِيرْنَاتِي",
    "هَيَّا نَتَعَرَّفُ عَلَى الْقُرُنْفُلِ، وَهُوَ مِنَ التَّوَابِلِ الْمُرْتَبِطَةِ بِتَارِيخِ تِيرْنَاتِي. مِنَ الشَّجَرَةِ إِلَى الْجَزِيرَةِ، هُنَاكَ ثَلَاثُ مُفْرَدَاتٍ جَدِيدَةٍ نَتَعَلَّمُهَا."
  ],
  "91": [
    "بَابُوَا",
    "بُحَيْرَةُ سِنْتَانِي",
    "تَخَيَّلْ أَنَّكَ تَرَى قَارِبًا فِي بُحَيْرَةِ سِنْتَانِي. تَدْعُونَا الْمِيَاهُ الْوَاسِعَةُ قُرْبَ جَايَابُورَا إِلَى تَعَلُّمِ أَسْمَاءِ الْبُحَيْرَةِ وَالْمَاءِ وَالْقَارِبِ."
  ],
  "92": [
    "بَابُوَا الْغَرْبِيَّة",
    "جِبَالُ أَرْفَاك",
    "تَخَيَّلْ أَنَّكَ تَسْمَعُ أَصْوَاتَ الطُّيُورِ بَيْنَ أَشْجَارِ جِبَالِ أَرْفَاك. هَيَّا نَتَعَرَّفُ عَلَى كَلِمَاتِ الْجَبَلِ وَالطَّائِرِ وَالْغَابَةِ."
  ],
  "93": [
    "بَابُوَا الْجَنُوبِيَّة",
    "مُتَنَزَّهُ وَاسُور الْوَطَنِيُّ",
    "تَخَيَّلْ أَنَّكَ تَسْتَكْشِفُ الْأَرَاضِيَ الرَّطْبَةَ فِي مِيرَاوْكِه، وَتُشَاهِدُ الطُّيُورَ الْمَائِيَّةَ بَيْنَ الْمُسْتَنْقَعَاتِ وَمَرَاعِي السَّافَانَا. وَاسُور أَيْضًا مَحَطَّةٌ لِلطُّيُورِ الْمُهَاجِرَةِ مِنْ أُسْتُرَالِيَا وَنِيُوزِيلَنْدَا. هَيَّا نَتَعَلَّمُ مُفْرَدَاتِ الطَّبِيعَةِ وَالْحَيَوَانَاتِ، وَنَتَعَلَّمُ حِمَايَةَ مَوْطِنِهَا الطَّبِيعِيِّ!"
  ],
  "94": [
    "بَابُوَا الْوُسْطَى",
    "قِمَّةُ جَايَا",
    "تَخَيَّلْ أَنَّكَ تَنْظُرُ إِلَى قِمَّةٍ شَاهِقَةٍ فِي جِبَالِ سُودِيرْمَان. تَدْعُونَا هَذِهِ الرِّحْلَةُ الْخَيَالِيَّةُ إِلَى تَعَلُّمِ أَسْمَاءِ الْجَبَلِ وَالصَّخْرَةِ وَالْوَادِي."
  ],
  "95": [
    "بَابُوَا الْجَبَلِيَّة",
    "وَادِي بَالِيم",
    "تَخَيَّلْ مَنْظَرَ وَادٍ تُحِيطُ بِهِ الْجِبَالُ. يَدْعُونَا وَادِي بَالِيم إِلَى التَّعَرُّفِ عَلَى الْمَنَاظِرِ الطَّبِيعِيَّةِ وَحَيَاةِ السُّكَّانِ بِكُلِّ احْتِرَامٍ."
  ],
  "96": [
    "بَابُوَا الْجَنُوبِيَّة الْغَرْبِيَّة",
    "جُزُرُ رَاجَا أَمْبَات",
    "تَخَيَّلْ مَجْمُوعَةً مِنَ الْجُزُرِ فِي بَحْرِ رَاجَا أَمْبَات. تَحْتَ سَطْحِ الْمَاءِ حَيَاةٌ بَحْرِيَّةٌ مُدْهِشَةٌ. هَيَّا نَتَعَرَّفُ عَلَى كَلِمَاتِ الْجَزِيرَةِ وَالسَّمَكِ وَالشِّعَابِ الْمَرْجَانِيَّةِ."
  ]
};

export function getProvinceArabic(province) {
  return ARABIC[String(province.id)]?.[0] || province.name;
}

const cache = new Map();
const commons = "https://commons.wikimedia.org";
const wikiLink = title => `https://id.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(" ", "_"))}`;
function plain(html) {
  return new DOMParser().parseFromString(html || "", "text/html").body.textContent.trim();
}
function safeLink(url, fallback) {
  try { const u = new URL(url); return u.protocol === "https:" ? u.href : fallback; } catch { return fallback; }
}
async function query(base, params, signal) {
  const url = `${base}/w/api.php?${new URLSearchParams({action:"query",format:"json",formatversion:"2",origin:"*",...params})}`;
  const res = await fetch(url,{signal,credentials:"omit"});
  if (!res.ok) throw new Error("Sumber foto tidak tersedia");
  const data = await res.json();
  if (data.error) throw new Error(data.error.code);
  return data.query?.pages || [];
}
async function photoByFile(file, signal) {
  if (!file || /logo|flag|coat of arms|peta |\bmap\b|location map|locator|diagram|\.svg$/i.test(file)) return null;
  const pages = await query(commons,{titles:`File:${file}`,prop:"imageinfo",iiprop:"url|mime|extmetadata",iiurlwidth:"960",iiextmetadatafilter:"Artist|Attribution|LicenseShortName|LicenseUrl|UsageTerms"},signal);
  const image = pages[0]?.imageinfo?.[0];
  if (!image || !["image/jpeg","image/webp"].includes(image.mime)) return null;
  const meta = image.extmetadata || {};
  const license = plain(meta.LicenseShortName?.value);
  if (!/^(CC BY(?:-SA)?(?:\s|$)|CC0|Public domain)/i.test(license)) return null;
  const author = plain(meta.Attribution?.value || meta.Artist?.value);
  if (!author && !/CC0|Public domain/i.test(license)) return null;
  const source = safeLink(image.descriptionurl, `${commons}/wiki/File:${encodeURIComponent(file.replaceAll(" ","_"))}`);
  const licenseURL = safeLink(meta.LicenseUrl?.value, /^CC0|Public domain/i.test(license) ? "https://commons.wikimedia.org/wiki/Commons:Licensing" : null);
  if (!licenseURL) return null;
  const url = safeLink(image.thumburl || image.url, null);
  if (!url) return null;
  return {url, source, license, author, licenseURL, file};
}
async function loadPhoto(id, signal) {
  if (cache.has(id)) return cache.get(id);
  if (CURATED[id]) {
    try { const photo = await photoByFile(CURATED[id],signal); if (photo) {const curated = {...photo, verified:true};cache.set(id,curated);return curated;} } catch (error) { if(signal.aborted) throw error; }
  }
  const titles = ARTICLES[id] || [];
  for (let i=0;i<titles.length;i++) {
    try {
      const pages = await query(`https://${i===0?"id":"en"}.wikipedia.org`, {titles:titles[i],redirects:"1",prop:"pageimages",piprop:"name",pilicense:"free"},signal);
      const page = pages[0];
      if (!page || page.missing || !page.pageimage) continue;
      const photo = await photoByFile(page.pageimage,signal);
      if (photo) {cache.set(id,photo);return photo;}
    } catch(error) {if(signal.aborted) throw error;}
  }
  return null;
}


const PASSPORT_KEY = "kharithatul.passport.v1";
function readPassport() {
  try {
    const value = JSON.parse(localStorage.getItem(PASSPORT_KEY) || "[]");
    return Array.isArray(value) ? [...new Set(value.map(String).filter(id=>H[id]))] : [];
  } catch { return []; }
}
const normalizeArabic = text => text.normalize("NFC").replace(/[\u064b-\u065f\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا");
const PLURALS = {mosque:["مساجد"],dome:["قباب"],island:["جزر"],house:["بيوت"],tree:["أشجار"],animal:["حيوانات"],rock:["صخور"],mountain:["جبال"],volcano:["براكين"],fish:["أسماك"],ship:["سفن"],bird:["طيور"],water:["مياه"],forest:["غابات"],valley:["وادي","واد"],boat:["قاربا"],flower:["زهرة"],monument:["النصب التذكاري","النصب التذكارية"],coral:["الشعاب المرجانية"],instrument:["الآلة الموسيقية"],nutmeg:["جوزة الطيب"]};
const dictionary = new Map();
for (const [k,w] of Object.entries(W)) {
  const base = normalizeArabic(w[0]);
  for (const alias of [base,...(PLURALS[k]||[]).map(normalizeArabic)]) {
    dictionary.set(alias,k);
    if (!alias.startsWith("ال")) dictionary.set("ال"+alias,k);
  }
}
function matchWord(text) {
  let n = normalizeArabic(text);
  for (const prefix of ["", "و", "ف", "ب", "ك", "ل", "وب", "ول", "فب", "فل"]) {
    if (!n.startsWith(prefix)) continue;
    const rest=n.slice(prefix.length);
    if (dictionary.has(rest)) return dictionary.get(rest);
    if (rest.startsWith("ل") && dictionary.has("ا"+rest)) return dictionary.get("ا"+rest);
    if (rest.endsWith("ا") && dictionary.has(rest.slice(0,-1))) return dictionary.get(rest.slice(0,-1));
  }
  return null;
}
function tokenizeStory(story) {
  const parts = story.match(/[\u0621-\u063a\u0641-\u064a\u064b-\u065f\u0670]+|[^\u0621-\u063a\u0641-\u064a\u064b-\u065f\u0670]+/gu) || [];
  const result=[];
  for(let i=0;i<parts.length;i++) {
    const pair=parts[i+1]?.trim()==="" && parts[i+2] ? parts[i]+parts[i+1]+parts[i+2] : null;
    const key=pair && matchWord(pair);
    if(key) {result.push({text:pair,key});i+=2;}
    else result.push({text:parts[i],key:matchWord(parts[i])});
  }
  return result;
}
// Galeri tambahan menggunakan foto yang disematkan di artikel yang sama.
// Foto artikel tidak otomatis membuktikan lokasi atau subjek foto.
const extraCache=new Map();
async function loadExtraPhotos(id, lead, signal) {
  if(extraCache.has(id)) return extraCache.get(id).filter(p=>p.url!==lead?.url);
  const titles=ARTICLES[id]||[];
  const results=[];
  const seen=new Set([lead?.file?.replaceAll("_"," ").toLowerCase()]);
  for(let i=0;i<titles.length && results.length<3;i++) {
    try {
      const pages=await query(`https://${i===0?"id":"en"}.wikipedia.org`,{titles:titles[i],redirects:"1",prop:"images",imlimit:"30"},signal);
      const names=(pages[0]?.images||[]).map(p=>p.title.replace(/^File:/i, ""))
        .filter(n=>/\.(jpe?g|webp)$/i.test(n) && !/logo|flag|coat of arms|map|peta|diagram|icon|symbol|collage|signature|portrait/i.test(n));
      const candidates=names.filter(n=>!seen.has(n.replaceAll("_"," ").toLowerCase())).slice(0,8);
      // Batch at most three requests at once to avoid overloading the source.
      for(let j=0;j<candidates.length && results.length<3;j+=3) {
        const batch=await Promise.allSettled(candidates.slice(j,j+3).map(n=>photoByFile(n,signal)));
        if(signal.aborted) throw new Error("Dibatalkan");
        for(const item of batch) {
          if(item.status!=="fulfilled"||!item.value)continue;
          const p=item.value, name=p.file.replaceAll("_"," ").toLowerCase();
          if(seen.has(name)||p.url===lead?.url||results.some(x=>x.url===p.url))continue;
          seen.add(name);results.push(p);
          if(results.length===3)break;
        }
      }
    } catch(error) {if(signal.aborted) throw error;}
  }
  extraCache.set(id,results);
  return results;
}

export default function ProvinceHighlight({ province }) {
  const id = String(province.id);
  const h = H[id];
  const [photoState,setPhotoState] = useState({id,status:"loading",photo:null});
  const [revealed,setRevealed] = useState(false);
  const [extras,setExtras]=useState([]);
  const [galleryStatus,setGalleryStatus]=useState("idle");
  const [slide,setSlide]=useState(0);
  const [broken,setBroken]=useState([]);
  const [chosen,setChosen]=useState(null);
  const [rate,setRate]=useState(0.9);
  const [speaking,setSpeaking]=useState("");
  const [audioError,setAudioError]=useState("");
  const utterance=useRef(null);
  const [stamps,setStamps]=useState(readPassport);
  const [stampMessage,setStampMessage]=useState("");
  const extraRequest=useRef(null);
  function stopAudio() {
    if(utterance.current) {
      utterance.current.onend=null;utterance.current.onerror=null;
      window.speechSynthesis?.cancel();utterance.current=null;
    }
    setSpeaking("");
  }
  function speak(text,kind) {
    stopAudio();setAudioError("");
    if(!window.speechSynthesis || !window.SpeechSynthesisUtterance) {setAudioError("Browser ini belum mendukung audio.");return;}
    const voices=window.speechSynthesis.getVoices().filter(v=>/^ar(?:[-_]|$)/i.test(v.lang));
    if(!voices.length){setAudioError("Suara Arab belum tersedia. Aktifkan atau unduh suara bahasa Arab pada perangkat, lalu coba lagi.");return;}
    const u=new SpeechSynthesisUtterance(text);
    u.voice=voices.find(v=>/^ar[-_]SA$/i.test(v.lang))||voices[0];u.lang=u.voice.lang;u.rate=rate;
    utterance.current=u;setSpeaking(kind);
    u.onend=()=>{if(utterance.current===u){utterance.current=null;setSpeaking("");}};
    u.onerror=()=>{if(utterance.current===u){utterance.current=null;setSpeaking("");setAudioError("Audio tidak dapat diputar. Silakan coba lagi.");}};
    try {window.speechSynthesis.speak(u);} catch {utterance.current=null;setSpeaking("");setAudioError("Audio tidak dapat diputar.");}
  }
  function collectStamp(){
    const next=[...new Set([...readPassport(),...stamps,id])];
    setStamps(next);
    try {localStorage.setItem(PASSPORT_KEY,JSON.stringify(next));setStampMessage("Stempel tersimpan! ✨");}
    catch {setStampMessage("Stempel ditambahkan untuk sesi ini saja; penyimpanan browser tidak tersedia.");}
  }
  useEffect(()=>{
    const synth=window.speechSynthesis;
    synth?.getVoices();
    setExtras([]);setGalleryStatus("idle");setSlide(0);setBroken([]);setChosen(null);setStampMessage("");setSpeaking("");setAudioError("");
    return ()=>{
      extraRequest.current?.abort();
      if(utterance.current){utterance.current.onend=null;utterance.current.onerror=null;synth?.cancel();utterance.current=null;}
    };
  },[id]);
  async function expandGallery(){
    extraRequest.current?.abort();
    const controller=new AbortController();extraRequest.current=controller;
    setGalleryStatus("loading");
    const timer=setTimeout(()=>{controller.abort();if(extraRequest.current===controller){setGalleryStatus("unavailable");}},15000);
    try {
      const list=await loadExtraPhotos(id,photoState.photo,controller.signal);
      if(!controller.signal.aborted){setExtras(list);setGalleryStatus(list.length?"ready":"unavailable");}
    }catch{if(!controller.signal.aborted)setGalleryStatus("unavailable");}
    finally{clearTimeout(timer);}
  }
  useEffect(()=>{
    const controller=new AbortController();
    let live=true;
    setRevealed(false);
    setPhotoState({id,status:"loading",photo:null});
    const timer=setTimeout(()=>{controller.abort();if(live)setPhotoState({id,status:"unavailable",photo:null});},12000);
    loadPhoto(id,controller.signal).then(photo=>{
      if(live && !controller.signal.aborted)setPhotoState({id,status:photo?"ready":"unavailable",photo});
    }).catch(()=>{if(live && !controller.signal.aborted)setPhotoState({id,status:"unavailable",photo:null});}).finally(()=>clearTimeout(timer));
    return ()=>{live=false;clearTimeout(timer);controller.abort();};
  },[id]);
  if (!h) return null;
  const state=photoState.id===id?photoState:{status:"loading",photo:null};
  const photos=[state.photo,...extras].filter(p=>p&&!broken.includes(p.url));
  const photo=photos[Math.min(slide,Math.max(0,photos.length-1))]||null;
  const selectedWord=chosen?W[chosen]:null;
  const stampCount=stamps.length;
  const word=W[h[3]];
  const ar=ARABIC[id];
  const article=wikiLink(ARTICLES[id]?.[0]||h[0]);
  const source=id==="93"?"https://www.indonesia.travel/id/id/destination/maluku-papua/papua-selatan/merauke---wasur-national-park":article;
  const gallery=`${commons}/w/index.php?search=${encodeURIComponent(h[0])}&title=Special:MediaSearch&type=image`;
  return (
    <>
      <style>{`
        .ph2{margin:8px 12px 14px;border:1px solid #dce7da;border-radius:18px;overflow:hidden;color:#244b3b;background:#fffefa;box-shadow:0 8px 24px #244b3b13;animation:ph2-enter .55s cubic-bezier(.2,.75,.2,1) both}
        .ph2-hero{height:clamp(235px,29vw,340px);position:relative;overflow:hidden;background:linear-gradient(135deg,#c5dacd,#e9dfc9);isolation:isolate;display:flex;align-items:flex-end}
        .ph2-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:ph2-photo .9s ease-out both;z-index:-2}
        .ph2-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(12,37,29,.93),rgba(12,37,29,.38) 47%,transparent 85%);z-index:-1;pointer-events:none}
        .ph2-hero .ph2-fallback{position:absolute;inset:0;display:grid;place-items:center;font-size:48px;color:#244b3b;z-index:-2}
        .ph2-loading{position:absolute;inset:0;background:linear-gradient(110deg,transparent 25%,#ffffff45 48%,transparent 70%);animation:ph2-shimmer 1.4s ease-in-out infinite}
        .ph2-top{position:absolute;top:12px;left:12px;right:12px;display:flex;justify-content:space-between;gap:5px;align-items:center}
        .ph2-pill{background:#183b30e8;color:#fff;border:1px solid #ffffff55;font-size:10px;letter-spacing:.65px;font-weight:750;border-radius:99px;padding:6px 10px}
        .ph2-heading{padding:18px;width:100%;color:white;animation:ph2-up .6s .12s both}
        .ph2-heading small{color:#f2d7a6;font-size:10px;letter-spacing:1.6px;font-weight:800}
        .ph2-heading .ph2-title-id{display:block;color:#fff;font-size:14px;margin-top:4px;line-height:1.4}
        .ph2-heading .ph2-province-ar{display:block;direction:rtl;text-align:right;font-size:17px;color:#f2d7a6;letter-spacing:0}
        .ph2-body .ph2-story-ar{font-size:22px;line-height:1.9;text-align:right;direction:rtl;color:#244b3b;letter-spacing:0;font-family:"Noto Naskh Arabic","Amiri",Tahoma,serif}
        .ph2-body .ph2-story-id{font-size:13px;line-height:1.7;border-top:1px solid #dce7da;padding-top:10px}
        .ph2-heading h4{margin:6px 0 0;color:white;font-size:clamp(21px,2.4vw,30px);line-height:1.12;letter-spacing:-.5px}
        .ph2-credit{padding:6px 14px;font-size:10px;line-height:1.45;color:#59665b;border-bottom:1px solid #edf0e9;overflow-wrap:anywhere}
        .ph2 a{color:inherit;text-decoration:underline;text-underline-offset:2px}
        .ph2-body{padding:15px 17px 17px;background:linear-gradient(135deg,#fffefa,#f0f5ed)}
        .ph2-body p{margin:6px 0 11px;font-size:13px;color:#455e50;line-height:1.6;animation:ph2-up .5s .2s both}
        .ph2-eyebrow{font-size:10px;letter-spacing:1.5px;color:#95683a;font-weight:800}
        .ph2-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 13px}
        .ph2-chip{display:inline-flex;gap:5px;align-items:center;background:#fff;border:1px solid #dce7da;border-radius:99px;padding:5px 9px;font-size:11px;animation:ph2-up .45s both;animation-delay:calc(.25s + var(--i)*.09s)}
        .ph2-quiz{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;background:#e3eee3;border-radius:10px;font-size:12px}
        .ph2-quiz button{background:#265541;color:#fff;border:0;border-radius:8px;padding:7px 11px;font:inherit;font-weight:700;cursor:pointer}
        .ph2-answer{color:#244b3b;font-size:19px;font-weight:700;animation:ph2-up .3s both}
        .ph2-links{display:flex;gap:13px;flex-wrap:wrap;margin-top:10px;font-size:11px;color:#365d49;font-weight:600}

        .ph2-heading{text-align:right}.ph2-heading small{display:block;letter-spacing:.4px}.ph2-heading h4{font-family:"Noto Naskh Arabic","Amiri",Tahoma,serif;line-height:1.6}
        .ph2-nav{position:absolute;top:48%;left:10px;right:10px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;z-index:2}.ph2-nav button,.ph2-nav span{background:#183b30dc;color:white;border:1px solid #ffffff77;border-radius:50px;padding:6px 12px;pointer-events:auto;font:inherit}.ph2-nav button{font-size:24px;cursor:pointer;line-height:1}.ph2-nav span{font-size:12px}
        .ph2-gallerybar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 14px;background:#fffefa;border-bottom:1px solid #dce7da}.ph2-gallerybar small{font-size:11px}.ph2-thumbs{display:flex;gap:6px;flex-wrap:wrap}.ph2-thumbs button{width:68px;height:46px;padding:0;border:2px solid transparent;border-radius:8px;overflow:hidden;background:#e6eee5;cursor:pointer}.ph2-thumbs button[aria-pressed=true]{border-color:#265541}.ph2-thumbs img{width:100%;height:100%;object-fit:cover;display:block}
        .ph2-action{background:#265541;color:white;border:0;border-radius:9px;padding:8px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;transition:transform .2s,background .2s}.ph2-action:hover:not(:disabled){transform:translateY(-2px);background:#193b2c}.ph2-action:disabled{opacity:.65;cursor:default}.ph2-action:focus-visible,.ph2-inlineword:focus-visible,.ph2-chip:focus-visible{outline:3px solid #b58a4a;outline-offset:3px}.ph2-plain{background:#e4ede2;color:#244b3b}.ph2-plain:hover:not(:disabled){background:#dce8db;color:#244b3b}
        .ph2-audio{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0}.ph2-audio label{font-size:12px;display:flex;align-items:center;gap:5px}.ph2-audio select{font:inherit;background:#fff;border:1px solid #dce7da;border-radius:7px;padding:5px;color:#244b3b}.ph2-audio small{flex-basis:100%;font-size:11px;color:#536c5c}
        .ph2-inlineword{display:inline;font:inherit;line-height:inherit;color:#206044;background:#e4eee1;border:0;border-bottom:1px dashed #42795b;border-radius:5px;padding:0 2px;cursor:pointer;vertical-align:baseline}.ph2-inlineword[aria-pressed=true]{background:#f0d6a2;color:#244b3b}.ph2-chip{color:#244b3b;cursor:pointer;font-family:inherit}.ph2-chip span{font-size:17px;font-family:"Noto Naskh Arabic","Amiri",Tahoma,serif}
        .ph2-dictionary{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:#fffefa;border:1px solid #bed0be;border-radius:12px;padding:12px;margin:10px 0;animation:ph2-up .3s both}.ph2-dictionary strong{display:block;font-size:30px;line-height:1.7;color:#265541}.ph2-dictionary span,.ph2-dictionary small{display:block;font-size:12px}.ph2-dictionary p{font-size:20px;margin:2px 0}.ph2-dictionary .ph2-action{margin:3px}.ph2-audioerror{color:#8c4525!important}
        .ph2-passport{margin-top:16px;border:1px solid #d6c5a2;border-radius:14px;background:linear-gradient(135deg,#f9f1df,#e8f0e3);padding:14px}.ph2-passhead{display:flex;justify-content:space-between;align-items:center;gap:10px}.ph2-passhead small{color:#95683a;font-weight:700;font-size:10px}.ph2-passhead h4{margin:5px 0;font-size:17px;color:#244b3b}.ph2-passhead span{font-size:12px}.ph2-passhead .ph2-stamp{border:2px dashed #ae8a4c;border-radius:50%;height:50px;width:50px;display:grid;place-items:center;font-size:26px;color:#95683a;transform:rotate(-10deg);flex-shrink:0}.ph2-progress{height:8px;background:#d7dfd1;border-radius:99px;overflow:hidden;margin:12px 0}.ph2-progress span{height:100%;display:block;background:#417a56;border-radius:99px;transition:width .5s}.ph2-passport details{margin:10px 0;font-size:12px}.ph2-passport summary{cursor:pointer;font-weight:700}.ph2-passport>small{font-size:10px;color:#53675a}.ph2-stamplist{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:5px;margin-top:8px}.ph2-stamplist>div{display:flex;flex-direction:column;gap:3px;border:1px dashed #a3ad9b;border-radius:8px;padding:7px;color:#5a655b;background:#ffffff80}.ph2-stamplist>div.earned{border:1px solid #51805a;background:#dfeedd;color:#254f37}.ph2-stamplist b{font-size:15px;direction:rtl;text-align:center}.ph2-stamplist small{font-size:10px;text-align:center}
        @media(prefers-reduced-motion:reduce){.ph2 *{transition:none!important}}

        @keyframes ph2-enter{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes ph2-photo{from{opacity:0;transform:scale(1.07)}to{opacity:1;transform:scale(1)}}
        @keyframes ph2-up{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}
        @keyframes ph2-shimmer{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
        @media(prefers-reduced-motion:reduce){.ph2,.ph2 *{animation:none!important}}
        @media(max-width:600px){.ph2{margin:6px 0 12px}.ph2-body{padding:12px}.ph2-heading{padding:13px}}
      `}</style>
      <article className="ph2" key={id} aria-label={`Jelajahi ${province.name}`}>
        <div className="ph2-hero">
          {photo ? <img key={photo.url} src={photo.url} alt={photo.verified?`Dokumentasi ${h[0]}`:`Foto referensi artikel tentang ${h[0]}`} onError={()=>{setBroken(old=>[...old,photo.url]);setSlide(0);}}/> : <div className="ph2-fallback" aria-hidden="true">{h[1]}</div>}
          {state.status==="loading" && <div className="ph2-loading" aria-hidden="true"/>}
          <div className="ph2-top"><span className="ph2-pill">✦ JELAJAH NUSANTARA</span><span className="ph2-pill">{photo?(photo.verified?"FOTO ASLI":"FOTO REFERENSI"):state.status==="loading"?"MEMUAT FOTO":"ILUSTRASI"}</span></div>
          {photos.length>1 && <div className="ph2-nav" aria-label="Navigasi galeri"><button type="button" aria-label="Foto sebelumnya" onClick={()=>setSlide((Math.min(slide,photos.length-1)+photos.length-1)%photos.length)}>‹</button><span>{Math.min(slide,photos.length-1)+1} / {photos.length}</span><button type="button" aria-label="Foto berikutnya" onClick={()=>setSlide((Math.min(slide,photos.length-1)+1)%photos.length)}>›</button></div>}
          <div className="ph2-heading"><span className="ph2-province-ar" lang="ar" dir="rtl">{getProvinceArabic(province)}</span><small>{province.name}</small><h4 lang="ar" dir="rtl" style={{textAlign:"right",letterSpacing:0}}>{ar?.[1] || h[0]}</h4><span className="ph2-title-id">{h[0]}</span></div>
        </div>
        {photo ? <div className="ph2-credit">Foto: {photo.author||"Wikimedia Commons"} · <a href={photo.source} target="_blank" rel="noreferrer">{photo.file}</a> · <a href={photo.licenseURL} target="_blank" rel="noreferrer">{photo.license}</a> · Tampilan foto dipotong agar sesuai bingkai. {!photo.verified && "Foto referensi artikel; lokasi pemotretan belum diverifikasi."}</div> : <div className="ph2-credit" role="status">{state.status==="loading"?"Mengambil foto dan informasi lisensi…":"Foto belum tersedia. Ilustrasi hanya sebagai pengganti sementara."} <a href={gallery} target="_blank" rel="noreferrer">Lihat galeri sumber</a></div>}
        <div className="ph2-gallerybar">
          {photos.length>1 && <div className="ph2-thumbs">{photos.map((p,i)=><button type="button" key={p.url} aria-label={`Buka foto ${i+1}`} aria-pressed={p.url===photo?.url} onClick={()=>setSlide(i)}><img src={p.url} alt="" loading="lazy" onError={()=>setBroken(old=>[...old,p.url])}/></button>)}</div>}
          {galleryStatus!=="ready" && <button className="ph2-action" type="button" disabled={galleryStatus==="loading"||state.status==="loading"} onClick={expandGallery}>{galleryStatus==="loading"?"Memuat galeri…":galleryStatus==="unavailable"?"Coba lagi galeri":"📷 Lihat foto lainnya"}</button>}
          {galleryStatus==="unavailable" && <small>Belum ada foto tambahan yang dapat dimuat. <a href={gallery} target="_blank" rel="noreferrer">Buka galeri sumber</a>.</small>}
        </div>
        <div className="ph2-body">
          <div className="ph2-eyebrow" lang="ar" dir="rtl" style={{textAlign:"right",fontSize:17,letterSpacing:0}}>هَيَّا نَنْطَلِقُ فِي رِحْلَةٍ!</div>
          <span className="ph2-eyebrow">AYO BERTUALANG!</span>
          {ar && <>
            <div className="ph2-audio">
              <button className="ph2-action" type="button" onClick={()=>speaking==="story"?stopAudio():speak(ar[2],"story")}>{speaking==="story"?"■ Hentikan narasi":"🔊 Dengarkan narasi Arab"}</button>
              <label>Kecepatan <select value={rate} onChange={e=>setRate(Number(e.target.value))}><option value={0.75}>Pelan</option><option value={0.9}>Normal</option><option value={1.05}>Cepat</option></select></label>
              <small>Klik kata Arab yang bergaris bawah untuk melihat artinya.</small>
            </div>
            <p className="ph2-story-ar" lang="ar" dir="rtl">{tokenizeStory(ar[2]).map((part,i)=>part.key?<button key={i} type="button" className="ph2-inlineword" aria-pressed={chosen===part.key} onClick={()=>setChosen(part.key)}>{part.text}</button>:<React.Fragment key={i}>{part.text}</React.Fragment>)}</p>
          </>}
          <p className="ph2-story-id" lang="id">{STORIES[id]||h[2]}</p>
          <div className="ph2-chips">{h.slice(3).map((k,i)=><button type="button" className="ph2-chip" key={k} style={{"--i":i}} onClick={()=>setChosen(k)}>{W[k][3]} <span lang="ar" dir="rtl">{W[k][0]}</span> · {W[k][2]}</button>)}</div>
          {selectedWord && <div className="ph2-dictionary" role="region" aria-label="Kamus mini"><div><small>KAMUS MINI · مُفْرَدَاتٌ</small><strong lang="ar" dir="rtl">{selectedWord[0]}</strong><span>{selectedWord[1]} · {selectedWord[2]}</span><p lang="ar" dir="rtl">{selectedWord[5]}</p><small>{selectedWord[6]}</small></div><div><button className="ph2-action" type="button" onClick={()=>speaking==="word"?stopAudio():speak(selectedWord[0],"word")}>{speaking==="word"?"■ Stop":"🔊 Dengarkan"}</button><button className="ph2-action ph2-plain" type="button" onClick={()=>{if(speaking==="word")stopAudio();setChosen(null);}}>Tutup ×</button></div></div>}
          {audioError && <p role="status" className="ph2-audioerror">{audioError}</p>}
          <div className="ph2-quiz"><span><b>Tantangan mini:</b> Apa bahasa Arabnya {word[2].toLowerCase()}?</span>{revealed?<span className="ph2-answer" lang="ar" dir="rtl">{word[0]}</span>:<button type="button" onClick={()=>setRevealed(true)}>Lihat jawaban</button>}</div>
          <section className="ph2-passport" aria-label="Paspor digital">
            <div className="ph2-passhead"><div><small>جَوَازُ الرِّحْلَةِ · PASPOR DIGITAL</small><h4>Paspor petualang Nusantara</h4><span>{stampCount} dari {Object.keys(H).length} provinsi dipelajari</span></div><span className="ph2-stamp" aria-hidden="true">{stamps.includes(id)?"✓":"✦"}</span></div>
            <div className="ph2-progress" role="progressbar" aria-label="Stempel terkumpul" aria-valuenow={stampCount} aria-valuemin={0} aria-valuemax={Object.keys(H).length}><span style={{width:`${stampCount/Object.keys(H).length*100}%`}}/></div>
            <button className="ph2-action" type="button" disabled={stamps.includes(id)} onClick={collectStamp}>{stamps.includes(id)?"✓ Stempel provinsi terkumpul":"🏅 Saya sudah mempelajari provinsi ini"}</button>
            {stampMessage && <p role="status">{stampMessage}</p>}
            <details><summary>Lihat koleksi stempel ({stampCount}/38)</summary><div className="ph2-stamplist">{Object.keys(H).map(k=><div key={k} className={stamps.includes(k)?"earned":""}><b>{stamps.includes(k)?"✓ ":"○ "}{ARABIC[k][0]}</b><small>{H[k][0]}</small></div>)}</div></details>
            <small>Stempel menandai materi yang telah kamu pelajari, bukan nilai ujian.</small>
          </section>
          <div className="ph2-links"><a href={source} target="_blank" rel="noreferrer">Baca tentang ciri khas ↗</a><a href={gallery} target="_blank" rel="noreferrer">Galeri dokumentasi ↗</a></div>
        </div>
      </article>
    </>
  );
}
