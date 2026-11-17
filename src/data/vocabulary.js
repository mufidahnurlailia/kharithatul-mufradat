export const REGION_INFO = {
  sumatra: {
    title: "Sumatera", subtitle: "Alam, bentang alam, dan lingkungan",
    intro: "Kenali kosakata Bahasa Arab melalui keindahan alam Sumatera.",
    emoji: "🌋",
    words: [
      { id: "jabal", arabic: "جَبَلٌ", latin: "Jabalun", meaning: "Gunung", emoji: "⛰️", category: "Alam", example: "هٰذَا جَبَلٌ", exampleMeaning: "Ini adalah gunung." },
      { id: "bahr", arabic: "بَحْرٌ", latin: "Bahrun", meaning: "Laut", emoji: "🌊", category: "Alam", example: "الْبَحْرُ وَاسِعٌ", exampleMeaning: "Laut itu luas." },
      { id: "nahr", arabic: "نَهْرٌ", latin: "Nahrun", meaning: "Sungai", emoji: "🏞️", category: "Alam", example: "النَّهْرُ طَوِيْلٌ", exampleMeaning: "Sungai itu panjang." },
      { id: "syajarah", arabic: "شَجَرَةٌ", latin: "Syajaratun", meaning: "Pohon", emoji: "🌳", category: "Alam", example: "هٰذِهِ شَجَرَةٌ", exampleMeaning: "Ini adalah pohon." },
      { id: "matar", arabic: "مَطَرٌ", latin: "Matharun", meaning: "Hujan", emoji: "🌧️", category: "Alam", example: "الْمَطَرُ غَزِيْرٌ", exampleMeaning: "Hujan turun deras." },
      { id: "zahr", arabic: "زَهْرَةٌ", latin: "Zahratun", meaning: "Bunga", emoji: "🌺", category: "Alam", example: "الزَّهْرَةُ جَمِيْلَةٌ", exampleMeaning: "Bunga itu indah." }
    ]
  },
  java: {
    title: "Jawa", subtitle: "Rumah, sekolah, dan kehidupan sehari-hari",
    intro: "Pelajari kata-kata Arab yang dekat dengan aktivitas sehari-hari.",
    emoji: "🏙️",
    words: [
      { id: "bait", arabic: "بَيْتٌ", latin: "Baitun", meaning: "Rumah", emoji: "🏠", category: "Tempat", example: "هٰذَا بَيْتِيْ", exampleMeaning: "Ini rumahku." },
      { id: "madrasah", arabic: "مَدْرَسَةٌ", latin: "Madrasatun", meaning: "Sekolah", emoji: "🏫", category: "Tempat", example: "أَذْهَبُ إِلَى الْمَدْرَسَةِ", exampleMeaning: "Saya pergi ke sekolah." },
      { id: "masjid", arabic: "مَسْجِدٌ", latin: "Masjidun", meaning: "Masjid", emoji: "🕌", category: "Tempat", example: "الْمَسْجِدُ قَرِيْبٌ", exampleMeaning: "Masjid itu dekat." },
      { id: "suq", arabic: "سُوْقٌ", latin: "Sūqun", meaning: "Pasar", emoji: "🛍️", category: "Tempat", example: "السُّوْقُ كَبِيْرٌ", exampleMeaning: "Pasar itu besar." },
      { id: "kitab", arabic: "كِتَابٌ", latin: "Kitābun", meaning: "Buku", emoji: "📘", category: "Benda", example: "هٰذَا كِتَابٌ", exampleMeaning: "Ini sebuah buku." },
      { id: "qalam", arabic: "قَلَمٌ", latin: "Qalamun", meaning: "Pulpen", emoji: "🖊️", category: "Benda", example: "هٰذَا قَلَمٌ", exampleMeaning: "Ini sebuah pulpen." }
    ]
  },
  bali: {
    title: "Bali & Nusa Tenggara", subtitle: "Wisata, pantai, dan perjalanan",
    intro: "Temukan kosakata seputar pantai, pulau, dan perjalanan.",
    emoji: "🏝️",
    words: [
      { id: "syati", arabic: "شَاطِئٌ", latin: "Syāthi'un", meaning: "Pantai", emoji: "🏖️", category: "Alam", example: "الشَّاطِئُ جَمِيْلٌ", exampleMeaning: "Pantai itu indah." },
      { id: "jazirah", arabic: "جَزِيْرَةٌ", latin: "Jazīratun", meaning: "Pulau", emoji: "🏝️", category: "Alam", example: "هٰذِهِ جَزِيْرَةٌ", exampleMeaning: "Ini sebuah pulau." },
      { id: "syams", arabic: "شَمْسٌ", latin: "Syamsun", meaning: "Matahari", emoji: "☀️", category: "Alam", example: "الشَّمْسُ مُشْرِقَةٌ", exampleMeaning: "Matahari bersinar." },
      { id: "maa", arabic: "مَاءٌ", latin: "Mā'un", meaning: "Air", emoji: "💧", category: "Alam", example: "الْمَاءُ بَارِدٌ", exampleMeaning: "Air itu dingin." },
      { id: "safinah", arabic: "سَفِيْنَةٌ", latin: "Safīnatun", meaning: "Kapal", emoji: "🚢", category: "Transportasi", example: "السَّفِيْنَةُ كَبِيْرَةٌ", exampleMeaning: "Kapal itu besar." },
      { id: "funduq", arabic: "فُنْدُقٌ", latin: "Funduqun", meaning: "Hotel", emoji: "🏨", category: "Tempat", example: "الْفُنْدُقُ نَظِيْفٌ", exampleMeaning: "Hotel itu bersih." }
    ]
  },
  kalimantan: {
    title: "Kalimantan", subtitle: "Hutan, tumbuhan, dan satwa",
    intro: "Belajar kosakata alam dan hewan dari kawasan hutan Kalimantan.",
    emoji: "🌴",
    words: [
      { id: "ghabah", arabic: "غَابَةٌ", latin: "Ghābatun", meaning: "Hutan", emoji: "🌳", category: "Alam", example: "الْغَابَةُ كَبِيْرَةٌ", exampleMeaning: "Hutan itu luas." },
      { id: "fil", arabic: "فِيْلٌ", latin: "Fīlun", meaning: "Gajah", emoji: "🐘", category: "Hewan", example: "الْفِيْلُ كَبِيْرٌ", exampleMeaning: "Gajah itu besar." },
      { id: "thair", arabic: "طَائِرٌ", latin: "Thā'irun", meaning: "Burung", emoji: "🐦", category: "Hewan", example: "الطَّائِرُ يَطِيْرُ", exampleMeaning: "Burung itu terbang." },
      { id: "hayawan", arabic: "حَيَوَانٌ", latin: "Hayawānun", meaning: "Hewan", emoji: "🦧", category: "Hewan", example: "هٰذَا حَيَوَانٌ", exampleMeaning: "Ini adalah hewan." },
      { id: "waraqah", arabic: "وَرَقَةٌ", latin: "Waraqatun", meaning: "Daun", emoji: "🍃", category: "Alam", example: "الْوَرَقَةُ خَضْرَاءُ", exampleMeaning: "Daun itu berwarna hijau." },
      { id: "asad", arabic: "أَسَدٌ", latin: "Asadun", meaning: "Singa", emoji: "🦁", category: "Hewan", example: "الْأَسَدُ قَوِيٌّ", exampleMeaning: "Singa itu kuat." }
    ]
  },
  sulawesi: {
    title: "Sulawesi", subtitle: "Laut, ikan, dan kehidupan pesisir",
    intro: "Kenali kosakata yang berkaitan dengan laut dan kehidupan pesisir.",
    emoji: "🐠",
    words: [
      { id: "samak", arabic: "سَمَكٌ", latin: "Samakun", meaning: "Ikan", emoji: "🐟", category: "Hewan", example: "السَّمَكُ فِي الْمَاءِ", exampleMeaning: "Ikan berada di air." },
      { id: "qarib", arabic: "قَارِبٌ", latin: "Qāribun", meaning: "Perahu", emoji: "🛶", category: "Transportasi", example: "هٰذَا قَارِبٌ", exampleMeaning: "Ini sebuah perahu." },
      { id: "mawj", arabic: "مَوْجٌ", latin: "Mawjun", meaning: "Ombak", emoji: "🌊", category: "Alam", example: "الْمَوْجُ عَالٍ", exampleMeaning: "Ombaknya tinggi." },
      { id: "mina", arabic: "مِيْنَاءٌ", latin: "Mīnā'un", meaning: "Pelabuhan", emoji: "⚓", category: "Tempat", example: "الْمِيْنَاءُ بَعِيْدٌ", exampleMeaning: "Pelabuhan itu jauh." },
      { id: "dolphin", arabic: "دُلْفِيْنٌ", latin: "Dulfīnun", meaning: "Lumba-lumba", emoji: "🐬", category: "Hewan", example: "الدُّلْفِيْنُ سَرِيْعٌ", exampleMeaning: "Lumba-lumba itu cepat." },
      { id: "samaka", arabic: "سَمَكَةٌ", latin: "Samakatun", meaning: "Seekor ikan", emoji: "🐠", category: "Hewan", example: "هٰذِهِ سَمَكَةٌ", exampleMeaning: "Ini seekor ikan." }
    ]
  },
  maluku: {
    title: "Maluku", subtitle: "Rempah, pulau, dan hasil laut",
    intro: "Jelajahi kosakata rempah dan hasil laut dari Kepulauan Maluku.",
    emoji: "🌶️",
    words: [
      { id: "tawabil", arabic: "تَوَابِلُ", latin: "Tawābil", meaning: "Rempah-rempah", emoji: "🌶️", category: "Makanan", example: "التَّوَابِلُ طَيِّبَةٌ", exampleMeaning: "Rempah-rempah itu harum." },
      { id: "milh", arabic: "مِلْحٌ", latin: "Milhun", meaning: "Garam", emoji: "🧂", category: "Makanan", example: "الْمِلْحُ أَبْيَضُ", exampleMeaning: "Garam itu putih." },
      { id: "qarnful", arabic: "قُرُنْفُلٌ", latin: "Qurunfulun", meaning: "Cengkih", emoji: "🌱", category: "Tumbuhan", example: "الْقُرُنْفُلُ طَيِّبُ الرَّائِحَةِ", exampleMeaning: "Cengkih beraroma harum." },
      { id: "filfil", arabic: "فِلْفِلٌ", latin: "Filfilun", meaning: "Lada", emoji: "🫚", category: "Makanan", example: "الْفِلْفِلُ مِنَ التَّوَابِلِ", exampleMeaning: "Lada termasuk rempah." },
      { id: "samak2", arabic: "سَمَكٌ", latin: "Samakun", meaning: "Ikan", emoji: "🐟", category: "Hewan", example: "السَّمَكُ طَازَجٌ", exampleMeaning: "Ikan itu segar." },
      { id: "nakhil", arabic: "نَخِيْلٌ", latin: "Nakhīlun", meaning: "Pohon kurma", emoji: "🌴", category: "Tumbuhan", example: "النَّخِيْلُ طَوِيْلٌ", exampleMeaning: "Pohon kurma itu tinggi." }
    ]
  },
  papua: {
    title: "Papua", subtitle: "Pegunungan, hujan, dan alam timur",
    intro: "Pelajari kosakata alam dari wilayah timur Indonesia.",
    emoji: "🏔️",
    words: [
      { id: "jabal2", arabic: "جَبَلٌ", latin: "Jabalun", meaning: "Gunung", emoji: "⛰️", category: "Alam", example: "الْجَبَلُ عَالٍ", exampleMeaning: "Gunung itu tinggi." },
      { id: "sahab", arabic: "سَحَابٌ", latin: "Sahābun", meaning: "Awan", emoji: "☁️", category: "Alam", example: "السَّحَابُ فِي السَّمَاءِ", exampleMeaning: "Awan berada di langit." },
      { id: "najm", arabic: "نَجْمٌ", latin: "Najmun", meaning: "Bintang", emoji: "⭐", category: "Alam", example: "النَّجْمُ لَامِعٌ", exampleMeaning: "Bintang itu bercahaya." },
      { id: "mathar", arabic: "مَطَرٌ", latin: "Matharun", meaning: "Hujan", emoji: "🌧️", category: "Alam", example: "الْمَطَرُ يَنْزِلُ", exampleMeaning: "Hujan sedang turun." },
      { id: "wahdah", arabic: "شَلَّالٌ", latin: "Syallālun", meaning: "Air terjun", emoji: "💦", category: "Alam", example: "الشَّلَّالُ جَمِيْلٌ", exampleMeaning: "Air terjun itu indah." },
      { id: "sama", arabic: "سَمَاءٌ", latin: "Samā'un", meaning: "Langit", emoji: "🌌", category: "Alam", example: "السَّمَاءُ زَرْقَاءُ", exampleMeaning: "Langit berwarna biru." }
    ]
  }
};

export const ALL_WORDS = Object.entries(REGION_INFO).flatMap(([region, info]) =>
  info.words.map(word => ({ ...word, region, regionName: info.title }))
);