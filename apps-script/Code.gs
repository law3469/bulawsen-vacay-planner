/**
 * Family Trip Studio — Google Apps Script Backend
 *
 * Setup:
 * 1. Create a new Google Sheet.
 * 2. Go to Extensions -> Apps Script, delete the default code, paste this file.
 * 3. Update FAMILY_PASSCODE and ADMIN_PIN below if desired.
 * 4. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Copy the Web App URL into config.js (or paste it in the site's Admin tab).
 */

const CONFIG = {
  SHEET_NAME: "StateStore",
  FAMILY_PASSCODE: "family2027",
  ADMIN_PIN: "2027"
};

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
    sheet.getRange("A1:C1").setValues([["key", "value", "updated_at"]]);
  }
  return sheet;
}

function readState_() {
  const sheet = getOrCreateSheet_();
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === "app_state" && rows[i][1]) {
      return JSON.parse(rows[i][1]);
    }
  }
  return null;
}

function writeState_(stateObj) {
  const sheet = getOrCreateSheet_();
  const json = JSON.stringify(stateObj);
  const now = new Date().toISOString();
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === "app_state") {
      sheet.getRange(i + 1, 2, 1, 2).setValues([[json, now]]);
      return;
    }
  }
  sheet.appendRow(["app_state", json, now]);
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = params.action || "ping";

    if (action === "ping") {
      return jsonResponse_({ ok: true, service: "A BuLawSen Kinda Vacay Planner API" });
    }

    if (action === "loadState") {
      if (params.passcode !== CONFIG.FAMILY_PASSCODE) {
        return jsonResponse_({ ok: false, error: "Incorrect family passcode." });
      }
      const state = readState_();
      return jsonResponse_({ ok: true, state: state });
    }

    return jsonResponse_({ ok: false, error: "Unknown action." });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (body.passcode !== CONFIG.FAMILY_PASSCODE) {
      return jsonResponse_({ ok: false, error: "Unauthorized passcode." });
    }

    if (body.action === "saveState" && body.state) {
      // Never persist secret PIN overrides from untrusted client payloads
      if (body.state.settings) {
        delete body.state.settings.familyPasscode;
        delete body.state.settings.adminPin;
      }
      writeState_(body.state);
      return jsonResponse_({ ok: true, savedAt: new Date().toISOString() });
    }

    return jsonResponse_({ ok: false, error: "Unknown POST action." });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}
