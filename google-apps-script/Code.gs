/**
 * ============================================================================
 * DETEKTIF SQUAD — SECURE GOOGLE APPS SCRIPT BACKEND (HMAC-SHA256)
 * ============================================================================
 * Cara Pasang (2 Menit):
 * 1. Buka Spreadsheet "Database_Detektif_Squad" di Google Drive Anda:
 *    https://docs.google.com/spreadsheets/d/1Ko9I-j9wHUYSj6KBYV4Gs1k-28QhVqZgbLP8DHhIvik/edit
 * 2. Klik menu: Extensions -> Apps Script
 * 3. Hapus kode default, tempel seluruh kode ini, lalu klik Save.
 * 4. Buka Project Settings (ikon gerigi) -> Script Properties -> Add script property:
 *    - Key: GAS_WEBHOOK_SECRET
 *    - Value: (samakan persis dengan GAS_WEBHOOK_SECRET di .env.local / Cloudflare Env)
 * 5. Klik Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Salin Web App URL yang muncul ke variabel GOOGLE_APPS_SCRIPT_URL di .env.local & Cloudflare!
 */

var SPREADSHEET_ID = "1Ko9I-j9wHUYSj6KBYV4Gs1k-28QhVqZgbLP8DHhIvik";
var ASSETS_FOLDER_ID = "1LvGoAOYUlZpVK4LZax5HkruosaQkrlLM";

function verifySignature_(rawPayload, timestamp, signatureHex) {
  var secret = PropertiesService.getScriptProperties().getProperty("GAS_WEBHOOK_SECRET");
  if (!secret) {
    throw new Error("GAS_WEBHOOK_SECRET belum diatur di Script Properties.");
  }
  var now = Date.now();
  var ts = Number(timestamp);
  if (!ts || Math.abs(now - ts) > 5 * 60 * 1000) {
    throw new Error("Request kadaluwarsa (anti-replay).");
  }
  var message = ts + "." + rawPayload;
  var digestBytes = Utilities.computeHmacSha256Signature(message, secret);
  var expectedHex = digestBytes
    .map(function (b) {
      var v = (b < 0 ? b + 256 : b).toString(16);
      return v.length === 1 ? "0" + v : v;
    })
    .join("");

  if (expectedHex !== signatureHex) {
    throw new Error("Tanda tangan HMAC tidak valid (akses ditolak).");
  }
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var rawPayload = JSON.stringify(body.payload || {});
    verifySignature_(rawPayload, body.timestamp, body.signature);

    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var action = body.action;
    var p = body.payload || {};

    if (action === "register_user") {
      var sheet = ss.getSheetByName("Users");
      sheet.appendRow([
        p.id || "",
        p.displayName || "",
        p.email || "",
        "'" + (p.phone || ""),
        p.passwordHash || "",
        new Date(p.createdAt || Date.now()).toISOString(),
        new Date().toISOString(),
      ]);
      return jsonOut_({ ok: true });
    }

    if (action === "login_log") {
      var usersSheet = ss.getSheetByName("Users");
      var rows = usersSheet.getDataRange().getValues();
      for (var i = 1; i < rows.length; i++) {
        if (String(rows[i][2]).toLowerCase() === String(p.email || "").toLowerCase()) {
          usersSheet.getRange(i + 1, 7).setValue(new Date().toISOString());
          break;
        }
      }
      return jsonOut_({ ok: true });
    }

    if (action === "log_game") {
      var logSheet = ss.getSheetByName("Game_Logs");
      logSheet.appendRow([
        new Date(p.timestamp || Date.now()).toISOString(),
        p.eventType || "",
        p.roomCode || "",
        p.caseId || "",
        p.caseTitle || "",
        p.hostName || "",
        p.hostUserId || "GUEST",
        p.players || "",
        p.mode || "",
        p.detail || "",
      ]);
      return jsonOut_({ ok: true });
    }

    if (action === "record_leaderboard") {
      var lbSheet = ss.getSheetByName("Leaderboard");
      lbSheet.appendRow([
        new Date(p.completedAt || Date.now()).toISOString(),
        p.roomCode || "",
        p.caseId || "",
        p.caseTitle || "",
        p.teamMembers || "",
        p.playerCount || 1,
        p.mode || "",
        p.score || 0,
        p.rank || "C",
        p.durationSec || 0,
        "Hint: " + (p.hintsUsed || 0) + " | Salah: " + (p.wrongAttempts || 0),
      ]);
      return jsonOut_({ ok: true });
    }

    if (action === "get_leaderboard") {
      var lb = ss.getSheetByName("Leaderboard");
      var data = lb.getDataRange().getValues();
      var entries = [];
      for (var r = 1; r < data.length; r++) {
        if (!data[r][1]) continue;
        entries.push({
          completedAt: data[r][0],
          roomCode: data[r][1],
          caseId: data[r][2],
          caseTitle: data[r][3],
          teamMembers: data[r][4],
          playerCount: Number(data[r][5] || 1),
          mode: data[r][6],
          score: Number(data[r][7] || 0),
          rank: data[r][8],
          durationSec: Number(data[r][9] || 0),
          stats: data[r][10],
        });
      }
      entries.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.durationSec - b.durationSec;
      });
      return jsonOut_({ ok: true, entries: entries.slice(0, 50) });
    }

    if (action === "list_drive_assets") {
      var root = DriveApp.getFolderById(p.folderId || ASSETS_FOLDER_ID);
      var files = root.getFiles();
      var list = [];
      while (files.hasNext()) {
        var f = files.next();
        list.push({
          id: f.getId(),
          name: f.getName(),
          mimeType: f.getMimeType(),
          size: f.getSize(),
        });
      }
      return jsonOut_({ ok: true, files: list });
    }

    return jsonOut_({ ok: false, error: "Aksi tidak dikenal." });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}
