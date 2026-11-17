# خَرِيْطَةُ الْمُفْرَدَاتِ — Khariithatul Mufradaat

Website pembelajaran kosakata Bahasa Arab melalui peta interaktif 38 provinsi Indonesia.

## Teknologi
- React + Vite
- React Leaflet + Leaflet
- Web Speech API (`SpeechSynthesis`) untuk text-to-speech Bahasa Arab
- CSS responsif
- `localStorage` hanya untuk menyimpan daftar kata yang sudah dipelajari di perangkat pengguna

## Tidak menggunakan
- Supabase
- Database
- Login / autentikasi
- Backend / server aplikasi
- File MP3 untuk pelafalan

## Menjalankan di komputer
Pastikan Node.js sudah terpasang, lalu buka terminal pada folder project:

```bash
npm install
npm run dev
```

Buka URL lokal yang muncul, biasanya `http://localhost:5173`.

## Build
```bash
npm run build
npm run preview
```

Hasil build akan berada di folder `dist`.

## Deploy ke Vercel
1. Upload/push folder project ini ke repository GitHub.
2. Masuk ke Vercel dan pilih **Add New → Project**.
3. Import repository GitHub.
4. Framework Preset: **Vite**.
5. Build Command: `npm run build`.
6. Output Directory: `dist`.
7. Klik **Deploy**.

## Cara kerja text-to-speech
Tombol speaker membuat `SpeechSynthesisUtterance` dari teks Arab, menetapkan bahasa `ar-SA`, lalu memanggil `window.speechSynthesis.speak()`. Tidak ada file suara yang diunggah atau disimpan.

**Catatan dukungan suara:** Ketersediaan dan kualitas suara Arab bergantung pada browser, sistem operasi, dan voice yang terpasang pada perangkat pengunjung. Chrome/Edge di desktop atau Android biasanya menyediakan lebih banyak pilihan voice. Jika voice Arab tidak tersedia, aplikasi akan memberi pemberitahuan.

## Data peta
Batas provinsi diambil saat runtime dari endpoint JSON statis publik:
`https://www.emsifa.com/api-wilayah-indonesia/v2/paths/{kode-provinsi}.json`

Endpoint tersebut adalah file JSON statis yang diakses browser, bukan backend atau database aplikasi ini. Daftar kode provinsi dan data kosakata disimpan lokal dalam project.

Peta dasar menggunakan tile CartoDB dan data OpenStreetMap. Karena peta dan batas wilayah diambil dari layanan eksternal, fitur peta membutuhkan koneksi internet. Daftar provinsi dan materi kosakata tetap dapat digunakan ketika data peta gagal dimuat.

## Data pembelajaran
Kosakata dalam project merupakan contoh awal. Sebelum digunakan sebagai materi pembelajaran resmi, periksa kembali harakat, transliterasi, makna, dan contoh kalimat bersama pengajar Bahasa Arab.

## Struktur folder
```text
khariithatul-mufradaat-static/
├── public/
├── src/
│   ├── components/
│   │   ├── IndonesiaMap.jsx
│   │   ├── WordCard.jsx
│   │   └── Quiz.jsx
│   ├── data/
│   │   ├── provinces.js
│   │   └── vocabulary.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```
