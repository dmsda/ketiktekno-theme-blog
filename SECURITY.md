# Security Policy

Keamanan repo ini penting karena proyek mencakup frontend publik, CMS, token API, dan potensi data editorial. Jika Anda menemukan celah keamanan, mohon laporkan secara privat dan jangan membuka issue publik.

## Versi yang Didukung

Fokus perbaikan keamanan berada pada:

- branch `main` atau branch default aktif,
- release terbaru yang sedang dipakai maintainer,
- dan konfigurasi yang terdokumentasi di repo ini.

Branch eksperimen atau fork lama mungkin tidak menerima patch keamanan.

## Cara Melaporkan Kerentanan

Kirim laporan privat ke:

- `redaksi@ketiktekno.com`

Gunakan subjek:

- `[SECURITY] Ringkasan singkat masalah`

Sertakan informasi berikut bila memungkinkan:

- deskripsi kerentanan,
- langkah reproduksi,
- dampak yang mungkin terjadi,
- file atau area yang terdampak,
- serta saran mitigasi bila Anda memilikinya.

Jika GitHub Security Advisories sudah diaktifkan untuk repo ini, maintainer dapat memilih memindahkan proses pelaporan ke sana. Sampai saat itu, email privat adalah kanal utama.

## Yang Sebaiknya Tidak Dilakukan

- Jangan buka issue publik untuk celah keamanan.
- Jangan lampirkan secret, token, password, atau dump sensitif di PR.
- Jangan menguji eksploitasi terhadap sistem produksi tanpa izin eksplisit.

## Target Respons

Sebagai target operasional awal:

- konfirmasi penerimaan laporan dalam 3 hari kerja,
- triage awal dalam 14 hari,
- pembaruan status berkala bila perbaikan membutuhkan waktu lebih lama.

Waktu aktual bisa berubah tergantung tingkat keparahan dan ketersediaan maintainer.

## Ruang Lingkup yang Perlu Perhatian

Beberapa area yang layak diaudit saat berkontribusi:

- kredensial Strapi dan file `.env`,
- scope `STRAPI_API_TOKEN`,
- aturan CORS dan middleware keamanan di [`cms/config/middlewares.ts`](cms/config/middlewares.ts),
- konfigurasi database dan SSL di [`cms/config/database.ts`](cms/config/database.ts),
- structured data atau metadata yang merujuk ke asset yang belum ada,
- file build, cache lokal, dan artefak yang tidak seharusnya masuk git.

## Responsible Disclosure

Mohon beri ruang bagi maintainer untuk:

- memverifikasi laporan,
- menyiapkan patch,
- dan mengomunikasikan mitigasi dengan aman.

Setelah isu diperbaiki, maintainer dapat memilih untuk mempublikasikan advisory, changelog keamanan, atau catatan rilis singkat.

## Catatan Maintainer Sebelum Repo Dibuka ke Publik

- Pastikan GitHub private vulnerability reporting diaktifkan.
- Pastikan `cms/.env` dan token lain tidak ikut terpublikasi.
- Pertimbangkan penggunaan alamat email khusus keamanan agar pelaporan tidak bercampur dengan inbox editorial.
