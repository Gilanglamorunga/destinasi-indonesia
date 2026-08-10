# TODO: Perbaikan Gambar Tidak Tersedia

## Masalah
Gambar di website tidak muncul karena path `image_url` di database (seed `migrate.js`)
tidak cocok dengan struktur folder file yang sebenarnya.

## Langkah Perbaikan

- [x] 1. Perbaiki path seed di `server/database/migrate.js` agar menunjuk ke file yang benar:
  - [x] Provinces → `/assets/images/Eksplorasi Provinsi Nusantara/*.png` & `peta Interaktif Nusantara`
  - [x] Destinations → `/assets/images/destinations/*.jpg` (sudah benar)
  - [x] Cultures → `/assets/images/cultures/*.jpg` (perbaiki nama/ekstensi file)
  - [x] Biodiversity → `/assets/images/Biodiversitas Nusantara/*.jpg`
  - [x] Culinary → `/assets/images/Kuliner Khas Nusantara/*.jpg`
  - [x] Gallery → validasi path
  - [x] Festivals → perbaiki path poster
  - [x] Timeline → `/assets/images/timeline/*.jpg` (sudah benar)
  - [x] News → perbaiki path
  - [x] Perbaiki entri invalid (Rafflesia, islands, dll)

- [x] 2. Buat script `server/scripts/fix_image_paths.js` untuk memperbaiki data
  yang sudah ada di database (opsi 1). Jalankan dengan: `npm run fix:images`

- [x] 3. Perbaiki `resolveImageUrl` di `client/src/utils/image.js` agar `/assets/...`
  juga di-resolve ke server (bukan hanya `/uploads/...`)

- [x] 4. Verifikasi path gambar: semua 33 path di database menunjuk ke file yang ada
  (diverifikasi via `node scripts/check_files_exist.js` → 0 file hilang)
