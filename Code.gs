/** ROBOVERSE workshop registration endpoint.
 * 1) Create a Google Sheet and copy its spreadsheet ID.
 * 2) Set SPREADSHEET_ID below, then deploy as a Web App.
 */
const SPREADSHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME = 'Registrations';

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    const required = ['studentName', 'className', 'school', 'parentName', 'mobile'];
    const missing = required.filter(k => !String(p[k] || '').trim());
    if (missing.length) return output_({ ok: false, message: 'Missing required fields: ' + missing.join(', ') });
    if (!/^[6-9]\d{9}$/.test(String(p.mobile).trim())) return output_({ ok: false, message: 'Invalid mobile number' });
    if (p.whatsapp && !/^[6-9]\d{9}$/.test(String(p.whatsapp).trim())) return output_({ ok: false, message: 'Invalid WhatsApp number' });

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Registration ID', 'Submitted At', 'Student Name', 'Class', 'School', 'Parent / Guardian', 'Mobile', 'WhatsApp', 'Email', 'Workshop', 'Workshop Date', 'Venue']);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, 12).setFontWeight('bold').setBackground('#10263d').setFontColor('#ffffff');
    }
    const id = 'RVB-' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss') + '-' + Math.floor(100 + Math.random() * 900);
    sheet.appendRow([
      id, new Date(), safe_(p.studentName), safe_(p.className), safe_(p.school), safe_(p.parentName),
      safe_(p.mobile), safe_(p.whatsapp), safe_(p.email), safe_(p.workshop), safe_(p.workshopDate), safe_(p.venue)
    ]);
    return output_({ ok: true, registrationId: id });
  } catch (err) {
    console.error(err);
    return output_({ ok: false, message: 'Server error. Please contact the workshop team.' });
  }
}

function doGet() {
  return output_({ ok: true, service: 'ROBOVERSE registration API', status: 'running' });
}

function safe_(value) {
  const s = String(value || '').trim();
  // Prevent spreadsheet formula injection from user-submitted values.
  return /^[=+@\-]/.test(s) ? "'" + s : s;
}

function output_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
