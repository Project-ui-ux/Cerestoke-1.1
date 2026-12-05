/**
 * GOOGLE APPS SCRIPT CODE UNTUK PENELITIAN SERIOUS GAME: STROKE PADA REMAJA & SIAGA STROKE
 * 
 * CARA MEMASANG:
 * 1. Buka Google Spreadsheet di browser Anda: https://sheets.new
 * 2. Di Google Spreadsheet, klik menu: Ekstensi -> Apps Script.
 * 3. Hapus isi Code.gs dan ganti/paste dengan seluruh kode ini.
 * 4. Klik Simpan (ikon disket / Ctrl + S).
 * 5. Klik "Deploy" (Terapkan) -> "Deployment Baru" (New Deployment).
 * 6. Pilih tipe: "Web App" (Aplikasi Web).
 * 7. Konfigurasi:
 *    - Deskripsi: API Serious Game Stroke
 *    - Execute as (Jalankan sebagai): Me (email akun Anda)
 *    - Who has access (Siapa yang memiliki akses): Anyone (Siapa saja)
 * 8. Klik "Deploy", beri izin otorisasi Google jika diminta.
 * 9. Salin "Web App URL" (akhiran /exec) dan tempelkan ke file app.js.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  
  try {
    var rawData = e.postData ? e.postData.contents : "";
    var data = {};
    if (rawData) {
      data = JSON.parse(rawData);
    } else if (e.parameter) {
      data = e.parameter;
    }

    var action = data.action;
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // 1. REGISTRASI USER BARU
    if (action === "register") {
      var userSheet = ss.getSheetByName("Users");
      if (!userSheet) {
        userSheet = ss.insertSheet("Users");
      }
      if (userSheet.getLastRow() === 0) {
        userSheet.appendRow(["Timestamp", "ID_Peserta", "Nama", "Kata_Sandi", "Usia", "Jenis_Kelamin", "Sekolah"]);
      }

      var id = data.id || ("R-" + Math.floor(1000 + Math.random() * 9000));
      var timestamp = new Date();
      var nama = data.nama || "Anonim";
      var password = data.password || data.kataSandi || data.sandi || "";
      var usia = data.usia || "";
      var jenisKelamin = data.gender || data.jenisKelamin || "";
      var sekolah = data.sekolah || "";

      // Dapatkan header sheet Users secara dinamis
      var headers = userSheet.getRange(1, 1, 1, Math.max(userSheet.getLastColumn(), 1)).getValues()[0];
      var passColIdx = -1;
      var namaColIdx = -1;
      var idColIdx = -1;
      var sekolahColIdx = -1;

      for (var h = 0; h < headers.length; h++) {
        var colName = headers[h].toString().toLowerCase();
        if (colName.indexOf("sandi") !== -1 || colName.indexOf("pass") !== -1) passColIdx = h + 1;
        if (colName.indexOf("nama") !== -1) namaColIdx = h + 1;
        if (colName.indexOf("id") !== -1) idColIdx = h + 1;
        if (colName.indexOf("sekolah") !== -1) sekolahColIdx = h + 1;
      }

      // Jika kolom Kata_Sandi belum ada di sheet Users, otomatis buatkan kolomnya
      if (passColIdx === -1) {
        if (namaColIdx > 0) {
          userSheet.insertColumnAfter(namaColIdx);
          passColIdx = namaColIdx + 1;
          if (idColIdx > namaColIdx) idColIdx++;
          if (sekolahColIdx > namaColIdx) sekolahColIdx++;
        } else {
          passColIdx = headers.length + 1;
        }
        userSheet.getRange(1, passColIdx).setValue("Kata_Sandi");
      }

      // Cek apakah data user sudah ada (berdasarkan ID atau Nama & Sekolah)
      var existingData = userSheet.getDataRange().getValues();
      var foundRow = -1;
      for (var i = 1; i < existingData.length; i++) {
        var rowId = (idColIdx > 0 && idColIdx <= existingData[i].length) ? existingData[i][idColIdx - 1] : existingData[i][1];
        var rowNama = (namaColIdx > 0 && namaColIdx <= existingData[i].length) ? existingData[i][namaColIdx - 1] : existingData[i][2];
        var rowSekolah = (sekolahColIdx > 0 && sekolahColIdx <= existingData[i].length) ? existingData[i][sekolahColIdx - 1] : (existingData[i][6] || "");
        
        if (rowId == id || (rowNama && rowNama.toString().toLowerCase() === nama.toLowerCase() && rowSekolah && rowSekolah.toString().toLowerCase() === sekolah.toLowerCase())) {
          foundRow = i + 1;
          id = rowId;
          break;
        }
      }

      if (foundRow === -1) {
        // Susun baris baru sesuai urutan kolom aktual pada spreadsheet
        var updatedHeaders = userSheet.getRange(1, 1, 1, userSheet.getLastColumn()).getValues()[0];
        var newRow = [];
        for (var c = 0; c < updatedHeaders.length; c++) {
          var title = updatedHeaders[c].toString().toLowerCase();
          if (title.indexOf("time") !== -1) newRow.push(timestamp);
          else if (title.indexOf("id") !== -1) newRow.push(id);
          else if (title.indexOf("nama") !== -1) newRow.push(nama);
          else if (title.indexOf("sandi") !== -1 || title.indexOf("pass") !== -1) newRow.push(password);
          else if (title.indexOf("usia") !== -1) newRow.push(usia);
          else if (title.indexOf("kelamin") !== -1 || title.indexOf("gender") !== -1) newRow.push(jenisKelamin);
          else if (title.indexOf("sekolah") !== -1) newRow.push(sekolah);
          else newRow.push("");
        }
        userSheet.appendRow(newRow);
      } else {
        // Jika user sudah terdaftar sebelumnya, perbarui kata sandinya
        if (password && passColIdx > 0) {
          userSheet.getRange(foundRow, passColIdx).setValue(password);
        }
      }

      // Catat juga ke sheet Logins
      var loginSheet = ss.getSheetByName("Logins");
      if (!loginSheet) {
        loginSheet = ss.insertSheet("Logins");
      }
      if (loginSheet.getLastRow() === 0) {
        loginSheet.appendRow(["Timestamp", "ID_Peserta", "Nama", "Usia", "Jenis_Kelamin", "Sekolah", "Status"]);
      }
      loginSheet.appendRow([timestamp, id, nama, usia, jenisKelamin, sekolah, "Registrasi Baru"]);

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        action: action,
        message: "Data pendaftaran berhasil tersimpan",
        user: { id: id, nama: nama, usia: usia, jenisKelamin: jenisKelamin, sekolah: sekolah }
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 2. RIWAYAT LOGIN KEMBALI USER
    if (action === "login") {
      var loginSheet = ss.getSheetByName("Logins");
      if (!loginSheet) {
        loginSheet = ss.insertSheet("Logins");
      }
      if (loginSheet.getLastRow() === 0) {
        loginSheet.appendRow(["Timestamp", "ID_Peserta", "Nama", "Usia", "Jenis_Kelamin", "Sekolah", "Status"]);
      }

      var id = data.id || "-";
      var timestamp = new Date();
      var nama = data.nama || "Anonim";
      var usia = data.usia || "";
      var jenisKelamin = data.gender || data.jenisKelamin || "";
      var sekolah = data.sekolah || "";

      loginSheet.appendRow([timestamp, id, nama, usia, jenisKelamin, sekolah, "Login Kembali"]);

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        action: action,
        message: "Aktivitas login berhasil dicatat",
        user: { id: id, nama: nama }
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 3. SIMPAN SKOR GAME & KUIS (SEMUA MASUK KE TAB 'Scores')
    if (action === "saveScore") {
      var scoreSheet = ss.getSheetByName("Scores");
      if (!scoreSheet) {
        scoreSheet = ss.insertSheet("Scores");
      }
      if (scoreSheet.getLastRow() === 0) {
        scoreSheet.appendRow(["Timestamp", "ID_Peserta", "Nama", "Game", "Level", "Skor", "Waktu_Detik", "Benar", "Total_Soal", "Status", "Catatan"]);
      }

      var timestamp = new Date();
      var id = data.id || "-";
      var nama = data.nama || "Anonim";
      var game = data.game || "GAME";
      var level = data.level || data.levelKategori || 1;
      var skor = data.skor !== undefined ? data.skor : 0;
      var waktu = data.waktu || 0;
      var benar = data.benar !== undefined ? data.benar : 0;
      var total = data.total !== undefined ? data.total : 0;
      var status = data.status || "Completed";
      var catatan = data.catatan || "";

      scoreSheet.appendRow([timestamp, id, nama, game, level, skor, waktu, benar, total, status, catatan]);

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        action: action,
        message: "Nilai berhasil disimpan ke spreadsheet"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 4. SIMPAN HASIL SKRINING RISIKO KLINIS (SIAGA STROKE)
    if (action === "saveScreening") {
      var screenSheet = ss.getSheetByName("Skrining_Risiko");
      if (!screenSheet) {
        screenSheet = ss.insertSheet("Skrining_Risiko");
      }
      if (screenSheet.getLastRow() === 0) {
        screenSheet.appendRow(["Timestamp", "Nama", "Usia", "Jenis_Kelamin", "BMI", "Tingkat_Risiko", "Probabilitas_Persen", "Faktor_Terdeteksi", "Rekomendasi_Medis"]);
      }

      var timestamp = new Date();
      var nama = data.nama || "Anonim";
      var usia = data.usia || "";
      var gender = data.gender || data.jenisKelamin || "";
      var bmi = data.bmi || "";
      var tingkatRisiko = data.tingkatRisiko || "";
      var probabilitas = data.probabilitas || "";
      var faktor = data.faktor || "";
      var rekomendasi = data.rekomendasi || "";

      screenSheet.appendRow([timestamp, nama, usia, gender, bmi, tingkatRisiko, probabilitas, faktor, rekomendasi]);

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        action: action,
        message: "Hasil skrining risiko stroke berhasil dicatat"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 5. SIMPAN CATATAN TEKANAN DARAH (SIAGA STROKE)
    if (action === "saveBloodPressure") {
      var tensiSheet = ss.getSheetByName("Catatan_Tensi");
      if (!tensiSheet) {
        tensiSheet = ss.insertSheet("Catatan_Tensi");
      }
      if (tensiSheet.getLastRow() === 0) {
        tensiSheet.appendRow(["Timestamp", "Nama", "Sistolik", "Diastolik", "Kategori_Tensi", "Kondisi_Pengukuran", "Catatan"]);
      }

      var timestamp = new Date();
      var nama = data.nama || "Anonim";
      var sistolik = data.sistolik || "";
      var diastolik = data.diastolik || "";
      var kategori = data.kategori || "";
      var kondisi = data.kondisi || "";
      var catatan = data.catatan || "";

      tensiSheet.appendRow([timestamp, nama, sistolik, diastolik, kategori, kondisi, catatan]);

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        action: action,
        message: "Catatan tekanan darah berhasil disimpan"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 6. RESET SEMUA DATA (DARI BARIS 2 KE BAWAH)
    if (action === "resetAllData") {
      var sheetNames = ["Users", "Logins", "Scores", "Skrining_Risiko", "Catatan_Tensi"];
      sheetNames.forEach(function(sName) {
        var sh = ss.getSheetByName(sName);
        if (sh && sh.getLastRow() > 1) {
          sh.deleteRows(2, sh.getLastRow() - 1);
        }
      });

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        action: action,
        message: "Seluruh data pengujian berhasil dikosongkan."
      })).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: "Action tidak dikenal: " + action
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var action = (e && e.parameter) ? e.parameter.action : "";

    // Ambil rekap leaderboard jika dibutuhkan
    if (action === "leaderboard") {
      var scoreSheet = ss.getSheetByName("Scores");
      if (!scoreSheet) {
        return ContentService.createTextOutput(JSON.stringify({ status: "success", data: [] })).setMimeType(ContentService.MimeType.JSON);
      }
      var rows = scoreSheet.getDataRange().getValues();
      var headers = rows[0];
      var result = [];
      for (var i = 1; i < rows.length; i++) {
        var rowObj = {};
        for (var j = 0; j < headers.length; j++) {
          rowObj[headers[j]] = rows[i][j];
        }
        result.push(rowObj);
      }
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        data: result
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // Ambil daftar partisipan Users jika dibutuhkan
    if (action === "users") {
      var uSheet = ss.getSheetByName("Users");
      if (!uSheet) {
        return ContentService.createTextOutput(JSON.stringify({ status: "success", data: [] })).setMimeType(ContentService.MimeType.JSON);
      }
      var uRows = uSheet.getDataRange().getValues();
      var uHeaders = uRows[0] || [];
      var uResult = [];
      for (var u = 1; u < uRows.length; u++) {
        var uObj = {};
        for (var uh = 0; uh < uHeaders.length; uh++) {
          uObj[uHeaders[uh]] = uRows[u][uh];
        }
        uResult.push(uObj);
      }
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        data: uResult
      })).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "API Serious Game Stroke Remaja & Siaga Stroke Aktif"
    })).setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * FUNGSI AUTO-SETUP GOOGLE SPREADSHEET
 * Jalankan fungsi ini sekali dari menu Google Apps Script untuk memastikan semua 5 sheet dan kolom Kata_Sandi siap.
 */
function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var sheetConfigs = [
    {
      name: "Users",
      headers: ["Timestamp", "ID_Peserta", "Nama", "Kata_Sandi", "Usia", "Jenis_Kelamin", "Sekolah"]
    },
    {
      name: "Logins",
      headers: ["Timestamp", "ID_Peserta", "Nama", "Usia", "Jenis_Kelamin", "Sekolah", "Status"]
    },
    {
      name: "Scores",
      headers: ["Timestamp", "ID_Peserta", "Nama", "Game", "Level_Kategori", "Skor", "Waktu_Detik", "Benar", "Total_Soal", "Status", "Catatan"]
    },
    {
      name: "Skrining_Risiko",
      headers: ["Timestamp", "Nama", "Usia", "Jenis_Kelamin", "BMI", "Tingkat_Risiko", "Probabilitas_Persen", "Faktor_Terdeteksi", "Rekomendasi_Medis"]
    },
    {
      name: "Catatan_Tensi",
      headers: ["Timestamp", "Nama", "Sistolik", "Diastolik", "Kategori_Tensi", "Kondisi_Pengukuran", "Catatan"]
    }
  ];

  sheetConfigs.forEach(function(cfg) {
    var sheet = ss.getSheetByName(cfg.name);
    if (!sheet) {
      sheet = ss.insertSheet(cfg.name);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(cfg.headers);
    } else if (cfg.name === "Users") {
      var hRow = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      var hasPass = hRow.some(function(col) {
        var c = col.toString().toLowerCase();
        return c.indexOf("sandi") !== -1 || c.indexOf("pass") !== -1;
      });
      if (!hasPass) {
        sheet.insertColumnAfter(3);
        sheet.getRange(1, 4).setValue("Kata_Sandi");
      }
    }
  });

  return "Setup 5 Tab Sheet berhasil!";
}

