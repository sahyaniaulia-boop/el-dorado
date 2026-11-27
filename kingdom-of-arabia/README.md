# Kingdom of Arabia — The Lost Language Kingdom

Game pembelajaran Bahasa Arab bergaya RPG medieval, dibuat dengan React + Vite.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite (umumnya http://localhost:5173).

## Build produksi

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist/`.

## Deploy ke Vercel

1. Ekstrak ZIP, lalu unggah folder proyek ke repository GitHub.
2. Di Vercel pilih **Add New → Project**, lalu impor repository tersebut.
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Klik Deploy.

`vercel.json` sudah disertakan untuk fallback SPA.

## Fitur

- Gerbang pembuka dengan animasi gerbang.
- Pilihan karakter Knight, Mage, dan Archer.
- Empat wilayah dengan progression lock.
- Tepat lima soal per wilayah (20 soal total).
- Jawaban salah dapat dicoba kembali; jawaban benar memberi 10 XP.
- Penyelesaian wilayah memberi 50 Gold dan membuka wilayah berikutnya.
- Efek suara sintetis dengan Web Audio API dan tombol mute.
- Progres disimpan di LocalStorage browser.

## Catatan

Google Fonts dimuat dari Google Fonts saat online. Audio dibuat oleh browser dan tidak memerlukan file audio eksternal. Data progres tersimpan lokal di browser/perangkat yang digunakan, bukan tersinkron antarperangkat.
