# 📊 Panduan Lengkap Pemasangan Google Sheets
## Database Resmi: CerebroTeens & Siaga Stroke

Aplikasi ini menggunakan **Google Spreadsheet** sebagai database *real-time*. Anda dapat menggunakan salah satu dari 2 cara mudah di bawah ini:

---

### Cara 1 (Paling Cepat & Otomatis &mdash; Direkomendasikan ⚡)
Skrip Google Apps Script yang kami sediakan memiliki fitur **Auto-Setup**: skrip akan **langsung membuat 5 tab sheet lengkap dengan header dan warna formatnya secara otomatis**!

1. Buka browser dan buat spreadsheet baru di: [sheets.new](https://sheets.new)
2. Beri judul spreadsheet Anda, misalnya: **`Database CerebroTeens & Siaga Stroke`**.
3. Di menu atas Google Spreadsheet, klik:  
   👉 **Ekstensi (Extensions)** &rarr; **Apps Script**.
4. Hapus tulisan default di editor Apps Script (`function myFunction() { ... }`).
5. Buka file [google-apps-script.js](file:///c:/Users/Ryuzeri/Documents/Experimental/google-apps-script.js), salin (Copy) seluruh isinya, dan tempelkan (Paste) ke editor Apps Script.
6. Klik ikon **Simpan** (ikon disket / `Ctrl + S`).
7. Pada menu pilihan fungsi di samping tombol "Debug" (di atas), pilih fungsi **`setupSheets`**, lalu klik **Run (Jalankan)**.
   * *Google akan meminta izin akses, klik `Review Permissions` &rarr; Pilih email Google Anda &rarr; Klik `Advanced (Lanjutan)` &rarr; Klik `Go to Untitled project (unsafe)` &rarr; Klik `Allow`.*
   * Kembali ke tab spreadsheet Anda: **5 Tab Sheet berwarna sudah otomatis dibuat rapi!**
8. Klik tombol biru **Deploy (Terapkan)** di pojok kanan atas &rarr; pilih **New deployment (Deployment baru)**.
9. Klik ikon gerigi (Select type) di kiri atas pop-up &rarr; pilih **Web app (Aplikasi web)**.
10. Atur konfigurasi:
    * **Description**: `API CerebroTeens & Siaga Stroke`
    * **Execute as**: `Me (email Anda)`
    * **Who has access**: `Anyone (Siapa saja)` *(Penting agar responden dapat menyimpan skor tanpa perlu login akun Google)*
11. Klik **Deploy**.
12. Salin (Copy) link **Web app URL** yang muncul (yang berakhiran `/exec`).
13. URL Web App yang telah aktif dan terhubung ke sistem:
    ```
    https://script.google.com/macros/s/AKfycbyVzuZKVuM0pZ_O4iIXutDvCqdmOFO43BloWUK0LQIsabV1uU3bP0GSpi8XDoK_Cz1ROQ/exec
    ```
    URL ini sudah otomatis dipasang di [app.js](file:///c:/Users/Ryuzeri/Documents/Experimental/app.js) dan [siaga-stroke-vanilla/app.js](file:///c:/Users/Ryuzeri/Documents/Experimental/siaga-stroke-vanilla/app.js). **Selesai! Seluruh data pendaftaran, login, kuis, skrining risiko, dan catatan tensi otomatis tersimpan secara real-time ke Google Spreadsheet Anda.**

---

### Cara 2: Import Manual File Template CSV
Jika Anda ingin mengimpor tab sheet secara manual, kami telah menyediakan 5 file template CSV siap pakai di folder [template-google-sheet/](file:///c:/Users/Ryuzeri/Documents/Experimental/template-google-sheet/):

1. **`1_Users.csv`** &rarr; Data profil pendaftaran responden (ID, Nama, Sandi, Usia, Gender, Sekolah).
2. **`2_Logins.csv`** &rarr; Catatan riwayat login masuk kembali.
3. **`3_Scores_Game.csv`** &rarr; Rekap nilai seluruh game (TTS, Cari Kata, Kuis 20 Soal SKT, Mitos/Fakta, Memori Kartu, Simulasi FAST).
4. **`4_Skrining_Risiko.csv`** &rarr; Hasil skrining 10 indikator klinis & probabilitas risiko stroke.
5. **`5_Catatan_Tensi.csv`** &rarr; Buku catatan monitoring tekanan darah harian.

**Cara Import ke Google Sheets:**
* Di Google Sheets, klik **File** &rarr; **Buka (Open)** atau **Impor (Import)** &rarr; Tab **Upload**.
* Tarik salah satu file CSV di atas, lalu pilih *"Sisipkan sheet baru"* (*Insert new sheet(s)*).

---

### 📋 Struktur Kolom Tiap Tab Spreadsheet

| Nama Tab Sheet | Kolom-Kolom Data | Kegunaan |
| :--- | :--- | :--- |
| **Users** | `Timestamp`, `ID_Peserta`, `Nama`, `Kata_Sandi`, `Usia`, `Jenis_Kelamin`, `Sekolah`, `Tanggal_Daftar` | Database pendaftaran partisipan |
| **Logins** | `Timestamp`, `ID_Peserta`, `Nama`, `Usia`, `Jenis_Kelamin`, `Sekolah`, `Status` | Monitoring frekuensi belajar siswa |
| **Scores** | `Timestamp`, `ID_Peserta`, `Nama`, `Game`, `Level_Kategori`, `Skor`, `Waktu_Detik`, `Benar`, `Total_Soal`, `Status`, `Catatan` | Skor TTS, Cari Kata, Kuis 20 Soal, dsb. |
| **Skrining_Risiko** | `Timestamp`, `Nama`, `Usia`, `Jenis_Kelamin`, `BMI`, `Tingkat_Risiko`, `Probabilitas_Persen`, `Faktor_Terdeteksi`, `Rekomendasi_Medis` | Rekap analisis kesehatan klinis |
| **Catatan_Tensi** | `Timestamp`, `Nama`, `Sistolik`, `Diastolik`, `Kategori_Tensi`, `Kondisi_Pengukuran`, `Catatan` | Riwayat tensi harian responden |
