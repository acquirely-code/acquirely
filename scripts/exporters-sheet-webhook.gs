/** @OnlyCurrentDoc */
// Google Apps Script for the "Exporter Leads" sheet. Receives Export Growth Audit requests from the website's server
// (app/api/lead/exporters) and adds each one as a row on the first tab. Setup: docs/audit-form.md, "Exporters form".
// After pasting a new version: Deploy > Manage deployments > Edit > Version: New version > Deploy (same URL).
const COLUMNS = [
  ['submittedAt', 'Submitted at'], ['outcome', 'Bucket'], ['company', 'Company name'], ['product', 'Product category'],
  ['exporting', 'Current status'], ['adSpend', 'Monthly ad spend'], ['budget', '₹75K + GST works?'],
  ['name', 'Full name'], ['role', 'Role'], ['email', 'Work email'], ['phone', 'Phone'],
  ['landingPageUrl', 'Landing page'], ['utm_source', 'utm_source'], ['utm_medium', 'utm_medium'],
  ['utm_campaign', 'utm_campaign'], ['utm_content', 'utm_content'], ['utm_term', 'utm_term'], ['utm_id', 'utm_id'],
  ['id', 'Lead ID'],
];

// Other header names a column may already have, e.g. one typed in by hand.
const ALIASES = {
  exporting: ['Currently exporting?'],
  company: ['Company'],
  product: ['Product', 'Products'],
  phone: ['Phone Number', 'WhatsApp', 'Contact Number'],
  email: ['Email'],
  adSpend: ['Current monthly ad spend (Meta + Google)', 'Current monthly ad spend', 'Ad spend'],
};

// The URL is public once deployed: limit length. Each new row is formatted as plain text before writing, so a phone
// number like "+91 98765 43210" stays text instead of becoming a formula (#ERROR!). A leading = or @ also gets a '
// in front, so nothing is ever written as a formula.
function clean(value) {
  const text = String(value === undefined || value === null ? '' : value).slice(0, 500);
  return text.charAt(0) === '=' || text.charAt(0) === '@' ? "'" + text : text;
}

function respond(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

function norm(text) {
  return String(text).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

// Values go under the matching header, whatever order the sheet's columns are in, so a reordered, renamed or
// hand-made header row can't shift data. A header matches by its label, its key (e.g. "phone") or an alias,
// ignoring case, spaces and punctuation; if several match, the leftmost is used. A field with no column yet gets a
// new column at the end, unless it is empty.
function doPost(e) {
  var data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return respond(false); }
  if (!data.id || !data.name || !data.email || !data.company) return respond(false);

  // Two near-simultaneous submissions could both add a header or a column; the lock keeps them in turn.
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMNS.map(function (c) { return c[1]; }));
      sheet.setFrozenRows(1);
    }
    var width = Math.max(sheet.getLastColumn(), 1);
    var headers = sheet.getRange(1, 1, 1, width).getValues()[0].map(norm);
    var row = new Array(headers.length).fill('');
    COLUMNS.forEach(function (c) {
      var value = clean(data[c[0]]);
      var names = [c[1], c[0]].concat(ALIASES[c[0]] || []).map(norm);
      var at = headers.findIndex(function (header) { return names.indexOf(header) >= 0; });
      if (at < 0) {
        if (!value) return;
        headers.push(norm(c[1]));
        row.push('');
        at = headers.length - 1;
        sheet.getRange(1, at + 1).setValue(c[1]);
      }
      row[at] = value;
    });
    var target = sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length);
    target.setNumberFormat('@');
    target.setValues([row]);
  } finally {
    lock.releaseLock();
  }
  return respond(true);
}
