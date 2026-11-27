export const regions = [
  {
    id: 0, name: 'Training Village', subtitle: 'Desa Pelatihan', type: 'KOSAKATA DASAR', icon: '🏘️', difficulty: 'PEMULA',
    story: 'Penduduk desa kehilangan kata-kata sederhana. Bantu mereka memulihkan kosakata dasar Bahasa Arab.',
    questions: [
      { q: 'Apa arti kata كِتَابٌ?', options: ['Buku', 'Pena', 'Pintu', 'Rumah'], answer: 'Buku', explain: 'كِتَابٌ berarti buku.' },
      { q: 'Bahasa Arab dari “rumah” adalah …', options: ['مَدْرَسَةٌ', 'بَيْتٌ', 'مَسْجِدٌ', 'سُوقٌ'], answer: 'بَيْتٌ', explain: 'بَيْتٌ berarti rumah.' },
      { q: 'Apa arti مَاءٌ?', options: ['Api', 'Udara', 'Air', 'Tanah'], answer: 'Air', explain: 'مَاءٌ berarti air.' },
      { q: 'Kata Arab yang berarti “guru laki-laki” adalah …', options: ['طَالِبٌ', 'مُعَلِّمٌ', 'طَبِيبٌ', 'تَاجِرٌ'], answer: 'مُعَلِّمٌ', explain: 'مُعَلِّمٌ berarti guru laki-laki.' },
      { q: 'Apa arti جَمِيلٌ?', options: ['Besar', 'Kecil', 'Indah', 'Jauh'], answer: 'Indah', explain: 'جَمِيلٌ berarti indah atau bagus.' }
    ]
  },
  {
    id: 1, name: 'Whispering Forest', subtitle: 'Hutan Kata Kerja', type: 'KATA BENDA & KATA KERJA', icon: '🌲', difficulty: 'MENENGAH',
    story: 'Hutan berbisik dengan kata kerja. Kenali tindakan dan benda untuk membuka jalan menuju jembatan kuno.',
    questions: [
      { q: 'Apa arti يَكْتُبُ?', options: ['Dia membaca', 'Dia menulis', 'Dia duduk', 'Dia berdiri'], answer: 'Dia menulis', explain: 'يَكْتُبُ adalah fi’il mudhāri’ yang berarti dia (laki-laki) sedang/akan menulis.' },
      { q: 'Bahasa Arab dari “makan” (kata kerja lampau) adalah …', options: ['شَرِبَ', 'ذَهَبَ', 'أَكَلَ', 'جَلَسَ'], answer: 'أَكَلَ', explain: 'أَكَلَ berarti telah makan.' },
      { q: 'Manakah yang termasuk kata benda (اِسْمٌ)?', options: ['يَذْهَبُ', 'اِقْرَأْ', 'مَدْرَسَةٌ', 'يَشْرَبُ'], answer: 'مَدْرَسَةٌ', explain: 'مَدْرَسَةٌ (sekolah) adalah isim atau kata benda.' },
      { q: 'Apa arti يَشْرَبُ الطِّفْلُ?', options: ['Anak itu makan', 'Anak itu minum', 'Anak itu tidur', 'Anak itu bermain'], answer: 'Anak itu minum', explain: 'يَشْرَبُ = minum, الطِّفْلُ = anak.' },
      { q: 'Kata kerja “pergi” dalam bentuk māḍī adalah …', options: ['ذَهَبَ', 'يَذْهَبُ', 'اِذْهَبْ', 'ذَاهِبٌ'], answer: 'ذَهَبَ', explain: 'ذَهَبَ berarti telah pergi; يَذْهَبُ berarti sedang/akan pergi.' }
    ]
  },
  {
    id: 2, name: 'Ancient Bridge', subtitle: 'Jembatan Percakapan', type: 'KALIMAT & PERCAKAPAN', icon: '🌉', difficulty: 'LANJUTAN',
    story: 'Penjaga jembatan hanya mengizinkan pelancong yang mampu menyusun kalimat dan percakapan sederhana.',
    questions: [
      { q: 'Apa arti أَيْنَ تَسْكُنُ؟', options: ['Siapa namamu?', 'Di mana kamu tinggal?', 'Kapan kamu datang?', 'Apa pekerjaanmu?'], answer: 'Di mana kamu tinggal?', explain: 'أَيْنَ = di mana, تَسْكُنُ = kamu tinggal.' },
      { q: 'Lengkapi: أَنَا … فِي الْجَامِعَةِ (Saya belajar di universitas).', options: ['أَدْرُسُ', 'يَدْرُسُ', 'تَدْرُسِينَ', 'دَرَسَ'], answer: 'أَدْرُسُ', explain: 'أَدْرُسُ berarti saya sedang belajar.' },
      { q: 'Terjemahan “هٰذَا قَلَمٌ جَدِيدٌ” adalah …', options: ['Ini buku baru', 'Itu pena baru', 'Ini pena baru', 'Ini pena kecil'], answer: 'Ini pena baru', explain: 'هٰذَا = ini (maskulin), قَلَمٌ = pena, جَدِيدٌ = baru.' },
      { q: 'Jawaban yang tepat untuk السَّلَامُ عَلَيْكُمْ adalah …', options: ['صَبَاحُ الْخَيْرِ', 'وَعَلَيْكُمُ السَّلَامُ', 'شُكْرًا', 'مَعَ السَّلَامَةِ'], answer: 'وَعَلَيْكُمُ السَّلَامُ', explain: 'Salam dijawab dengan وَعَلَيْكُمُ السَّلَامُ.' },
      { q: 'Susunan yang benar untuk “Fatimah membaca buku” adalah …', options: ['كِتَابًا تَقْرَأُ فَاطِمَةُ', 'فَاطِمَةُ تَقْرَأُ كِتَابًا', 'تَقْرَأُ كِتَابٌ فَاطِمَةُ', 'فَاطِمَةَ كِتَابٌ تَقْرَأُ'], answer: 'فَاطِمَةُ تَقْرَأُ كِتَابًا', explain: 'فَاطِمَةُ sebagai subjek, تَقْرَأُ kata kerja, كِتَابًا objek.' }
    ]
  },
  {
    id: 3, name: 'Royal Castle', subtitle: 'Kastil Raja', type: 'TATA BAHASA & UJIAN AKHIR', icon: '🏰', difficulty: 'MASTER',
    story: 'Raja menantangmu dengan ujian terakhir. Buktikan penguasaan kosakata, struktur kalimat, dan kaidah dasar Bahasa Arab.',
    questions: [
      { q: 'Manakah contoh jumlah ismiyyah?', options: ['ذَهَبَ عَلِيٌّ', 'يَكْتُبُ الطَّالِبُ', 'الْجَوُّ جَمِيلٌ', 'اِفْتَحِ الْبَابَ'], answer: 'الْجَوُّ جَمِيلٌ', explain: 'Jumlah ismiyyah diawali isim; الْجَوُّ جَمِيلٌ (cuaca itu indah).' },
      { q: 'Pilih bentuk jamak dari طَالِبٌ.', options: ['طَالِبَةٌ', 'طُلَّابٌ', 'طَالِبَانِ', 'مَطْلُوبٌ'], answer: 'طُلَّابٌ', explain: 'طُلَّابٌ adalah jamak taksir dari طَالِبٌ.' },
      { q: 'Pada kalimat إِنَّ الطَّالِبَ مُجْتَهِدٌ, kata الطَّالِبَ berkedudukan sebagai …', options: ['Isim إنَّ (manshub)', 'Khabar إنَّ (marfu’)', 'Mubtada’ (marfu’)', 'Maf’ul bih'], answer: 'Isim إنَّ (manshub)', explain: 'إِنَّ menashabkan isimnya; karena itu الطَّالِبَ berharakat fathah.' },
      { q: 'Pilih kata yang tepat: لَمْ … مُحَمَّدٌ (Muhammad belum pergi).', options: ['يَذْهَبُ', 'يَذْهَبْ', 'ذَهَبَ', 'ذَاهِبٌ'], answer: 'يَذْهَبْ', explain: 'لَمْ menjazmkan fi’il mudhāri’; يَذْهَبْ berakhir sukun.' },
      { q: 'Apa fungsi نَعْتٌ dalam frasa الْكِتَابُ الْجَدِيدُ?', options: ['Menjadi kata kerja', 'Menerangkan sifat isim sebelumnya', 'Menunjukkan objek', 'Menjadi kata sambung'], answer: 'Menerangkan sifat isim sebelumnya', explain: 'الْجَدِيدُ adalah na‘at (sifat) yang menerangkan الْكِتَابُ.' }
    ]
  }
]
