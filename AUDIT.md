# Audit — Best One Line of Python (u-mfnakmal-best-one-line-of-python-04eb5875)

Chief Judge & AI Evaluator audit, 7 Des 2026 ~04:20 WIB, sebelum submit.
Status setelah perbaikan: **BUILD-READY** (submit diurus koordinator terpisah;
TIDAK di-submit dari run ini).

- **Repo:** https://github.com/Muspinku/makefun-best-one-line-python
- **Commit lokal:** `1f096d6ac7adf98b5df45aa46dc5c43e79fed980`
  (initial, 2026-12-06T10:06:13Z — setelah bounty dibuka 2026-12-06T08:14:09Z ✓)
- **Hadiah:** $2, 1 paid place (winner takes all), 2.233 entri masuk (API, 7 Des 04:19 WIB)
- **Deadline (API):** 2026-12-07T08:10:00Z = 7 Des 15:10 WIB — masih terbuka
- **sealedWindow (API):** `null` → pola BIASA (bundle), bukan SENYAP ✓
- **Harness:** program/v1, media text, juri blind pairwise (GLM-5.3-flash),
  3 blind rounds, playoff top 3; kriteria juri no. 4: "Would run as written"

## Entri final

```python
print(f"two of 23 people share a birthday with probability {1-__import__('math').prod(1-i/365 for i in range(23)):.1%}")
```

- 120 karakter / 120 byte (dihitung manual, cocok dengan klaim README),
  1 baris, tanpa trailing newline, ASCII murni.
- Menjalankannya mencetak: `two of 23 people share a birthday with probability 50.7%`
- Kit dibaca: competition.yaml dari kit terverifikasi di disk
  (`kits/u-mfnakmal-best-one-line-of-python-04eb5875/…/competition.yaml`,
  bundle_sha256 `ebbdc18f…4507cde1`); gate 1–500 karakter terkonfirmasi dari kit.

## Audit 4 aspek (peran Juri Utama yang sangat ketat)

### (1) Kelengkapan aturan — LULUS
- entry.txt 120 karakter, dalam gate 1–500 ✓ · satu baris ✓ · UTF-8,
  bukan whitespace ✓ · ASCII murni (chars == bytes) ✓
- Program (`main.ts`, Node 22, stdlib only) menulis ke `/output` (default)
  atau `$MAKEFUN_OUTPUT_DIR` ✓ · deterministik (string tetap) + verifikasi
  byte-for-byte setelah tulis ✓ · tidak menghapus direktori output (grader
  me-mount-nya) ✓
- Entrypoint di root: `main.ts` ✓ · LICENSE MIT (OSI) ✓
- `.makefun/owner.json` berisi wallet `AVM5Fti6fpQ3XHuxtoxzxCotLU7ghJuHk9QA2uqjBNoW` ✓
- Repo dibuat setelah bounty dibuka (commit 10:06:13Z > buka 08:14:09Z) ✓
- Tanpa network / secret / env di program ✓
- Transkrip bundle: dibuat koordinator saat submit (bukan bagian build) — PENDING-SUBMIT

### (2) Kualitas & struktur kode — LULUS (setelah perbaikan)
- `main.ts`: validasi entry (1–500 karakter, ASCII murni, bukan whitespace,
  tanpa leading/trailing whitespace, satu baris), tulis file, baca balik +
  banding byte, tolak trailing newline. Hitung karakter per code point
  (`Array.from`), bukan UTF-16 unit — cocok dengan cara gate menghitung.
- Satu baris Python-nya sendiri dicek statis di audit ini (lihat bawah):
  sintaks valid, `math.prod` + generator expression benar, f-string
  `:.1%` benar, dan hasil matematikanya benar (lihat (3)).
- `package.json` ditambahkan saat audit (lihat kelemahan 2).
- Tanpa dead code, tanpa dependensi, tanpa network.

### (3) Kualitas hasil — dibaca sebagai juri blind pairwise
- Kriteria 1 (satu baris Python yang mengejutkan/berguna): paradoks ulang
  tahun — hasil 50,7% pada 23 orang melawan intuisi "butuh ~183 orang" ✓
- Kriteria 2 (kejutan saat baca pertama): angka 50,7% langsung terlihat dari
  f-string tanpa menjalankan apa pun ✓
- Kriteria 3 (berguna/cerdik): rumus eksak `1 - prod(1 - i/365)`, bukan
  simulasi acak — jawaban sama di tiap run, dan pembaca bisa pakai ulang
  rumusnya untuk ukuran grup lain dengan mengganti satu angka ✓
- Kriteria 4 (runs as written — diperiksa statis di audit ini):
  `__import__('math').prod(1-i/365 for i in range(23))` — generator expression
  sebagai argumen tunggal `prod` adalah sintaks valid; `math.prod` ada sejak
  Python 3.8; format `:.1%` mengalikan 100 + 1 desimal. Hitung manual:
  P(semua beda) untuk 23 orang ≈ 0,4927 → 1 − 0,4927 = 0,5073 → "50.7%" ✓
  cocok dengan klaim README. Tidak ada `;`, tidak ada helper, satu ekspresi ✓
- Kriteria 5 (ketat): 120 karakter, tiap kata/karakter punya peran; tie-break
  "teks lebih kecil" diuntungkan oleh panjang ini ✓
- Risiko jujur: "Birthday Paradox" adalah ide yang dikenal luas — beberapa
  entri lain di bounty ini juga memakai paradoks ulang tahun (terlihat dari
  judul submission di API). Pembeda entri ini: rumus eksak + f-string yang
  mencetak kalimat lengkap, bukan sekadar angka; tetap satu kalimat utuh yang
  bisa dikutip. Bukan kelemahan yang bisa diperbaiki tanpa mengganti ide.

### (4) Bukti submit — LULUS (build-ready, belum submit)
- README jelas + 3 badge live + entri + output yang diharapkan + ide +
  cara run + detail bounty.
- AUDIT.md ini (baru ditulis saat audit ini — sebelumnya tidak ada).
- **TIDAK di-submit** ke make.fun (sesuai tugas; submit butuh persetujuan wowo).
  Yang kurang untuk submit nanti: bundle transkrip + tanda tangan wallet —
  keduanya butuh langkah submit, bukan langkah build.

## 3 kelemahan terbesar yang ditemukan & diperbaiki saat audit

1. **Badge rank/reward README menunjuk repo yang SALAH.**
   Badge memakai `/Muspinku/best-one-line-python/`, padahal repo GitHub asli
   (per `.git/config`) adalah `Muspinku/makefun-best-one-line-python`.
   Badge rank/reward yang salah repo tidak akan menampilkan peringkat/hadiah
   entri ini — permukaan yang dilihat juri/manusia di GitHub jadi rusak.
   **Perbaikan:** kedua URL badge diperbaiki ke `makefun-best-one-line-python`.
   Verifikasi ulang: README dibaca ulang — badge bounty (slug-only) sudah
   benar, badge rank + reward kini memakai nama repo asli.
2. **`main.ts` tanpa `package.json` — module scope implisit.**
   `main.ts` memakai anotasi tipe TypeScript (`: string`, `: void`) + ESM
   `import`; tanpa `package.json`, format modul bergantung pada deteksi
   sintaks environment grader, bukan konfigurasi eksplisit. Preseden yang
   sama sudah diperbaiki di drop-it (W1) dengan alasan yang sama.
   **Perbaikan:** `package.json` ditambahkan (`"type": "module"`,
   `engines: node >= 22`, nama `makefun-best-one-line-python`). Verifikasi
   ulang: file dibaca ulang — isi cocok; run ulang tetap wajib oleh koordinator
   (lihat bawah) karena eksekusi di sesi ini terblokir flag sistem.
3. **Tidak ada AUDIT.md dan tidak ada artefak bukti visual.**
   Build sebelumnya tidak punya file audit 4 aspek; README juga tidak punya
   screenshot/kartu (hanya blok kode entri + output). Untuk entri teks ini
   blok kode sudah cukup sebagai bukti isi, tapi tidak ada bukti run yang
   bisa dibaca ulang.
   **Perbaikan:** AUDIT.md ini ditulis (4 aspek + 3 kelemahan + verifikasi
   statis baris Python). Screenshot run/kartu TIDAK dibuat di sesi ini
   (butuh eksekusi — terblokir); koordinator WAJIB menangkap screenshot run
   saat menjalankan tes lokal sebelum submit, dan menyimpannya di repo bila
   sempat — dicatat sebagai item terbuka, bukan blokir gate.

## Verifikasi ulang (pasca-perbaikan) — cek ulang audit ini

- [x] Entri dihitung manual: 120 karakter, 1 baris, ASCII — cocok README.
- [x] Baris Python diperiksa statis: sintaks valid, `math.prod` + generator
  benar, hasil 50,7% dihitung manual dari rumus eksak — cocok klaim README.
- [x] `main.ts` dibaca ulang penuh: guard lengkap, tulis + baca-balik +
  banding byte, tolak trailing newline; tidak ada jalur tulis sebelum guard.
- [x] README dibaca ulang: badge rank/reward kini `makefun-best-one-line-python`.
- [x] `package.json` dibaca ulang: `type: module`, engines node >= 22.
- [x] `.makefun/owner.json` dibaca ulang: wallet benar.
- [x] Deadline + sealedWindow diverifikasi dari API resmi make.fun
  (deadline 2026-12-07T08:10:00Z, sealedWindow null, acceptingSubmissions true).
- [ ] **TERBUKA — wajib sebelum submit (terblokir flag sistem di sesi ini):**
  `MAKEFUN_OUTPUT_DIR=./out node main.ts` 2× (exit 0, byte-identik) +
  `python3 out/entry.txt` (harus mencetak `…50.7%`) + `git ls-remote`
  (remote HEAD == commit lokal `1f096d6a…`) + commit + push perbaikan audit ini.

## Yang belum / tidak dilakukan

- Submit ke make.fun — TIDAK dilakukan (sesuai tugas).
- Eksekusi program di sesi ini — TIDAK dilakukan (flag execution-risk sistem);
  verifikasi baris Python dilakukan statis + hitung manual, bukan dengan run.
- Screenshot run — belum ada; tangkap saat tes lokal koordinator.
