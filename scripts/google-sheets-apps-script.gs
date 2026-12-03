/**
 * RoyalTech website leads → Google Sheet + Drive document + email.
 *
 * SETUP (one time)
 * 1. Create a Google Sheet named e.g. "RoyalTech Leads".
 * 2. Extensions → Apps Script. Delete the sample code. Paste this whole file. Save.
 * 3. Deploy → New deployment → type "Web app":
 *      - Execute as: Me
 *      - Who has access: Anyone
 *    Deploy, authorise (Drive + Gmail/send permissions when asked), copy the /exec URL.
 * 4. Put that URL in the site env as LEADS_WEBHOOK_URL and restart the site.
 *
 * Later edits: Deploy → Manage deployments → Edit → New version (keep the same /exec URL).
 *
 * What this script does for every lead:
 * - Appends a row to the "Leads" sheet (creates the tab + headers if missing).
 * - If a document is attached, saves it to Drive folder "RoyalTech Lead Documents"
 *   and puts the link in the Document column.
 * - Emails the full details (and document button) to the team addresses below.
 */

var SHEET_NAME = "Leads";
var DOC_FOLDER_NAME = "RoyalTech Lead Documents";
var NOTIFY_TO =
  "info@royaltechinnovation.co.in,sales@royaltechinnovation.co.in,fullstack.dev@royaltechinnovation.co.in";

var HEADERS = [
  "submittedAt",
  "name",
  "email",
  "phone",
  "service",
  "message",
  "source",
  "leadId",
  "Document",
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // avoids two simultaneous leads writing to the same row
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    var documentLink = "";
    if (data.document && data.document.base64) {
      try {
        documentLink = saveDocument_(data.document, data.leadId);
      } catch (docErr) {
        documentLink = "Upload failed: " + String(docErr);
      }
    }

    appendLeadRow_(data, documentLink);
    sendLeadEmail_(data, documentLink);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Opening the /exec URL in a browser confirms the script is live. */
function doGet() {
  return json_({
    ok: true,
    message: "RoyalTech lead endpoint is live. Send leads with POST.",
  });
}

function appendLeadRow_(data, documentLink) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0 || sheet.getLastColumn() < HEADERS.length) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }

  sheet.appendRow([
    clean_(data.submittedAt) || new Date().toISOString(),
    clean_(data.name),
    clean_(data.email),
    "'" + (data.phone == null ? "" : String(data.phone)),
    clean_(data.service),
    clean_(data.message),
    clean_(data.source),
    clean_(data.leadId),
    clean_(documentLink),
  ]);
}

/**
 * Saves a base64 document into Drive and returns its URL.
 * The file is private to the Google account that owns this script.
 */
function saveDocument_(doc, leadId) {
  var safeName = String(doc.name || "document").replace(/[\/\\]/g, "_");
  var bytes = Utilities.base64Decode(doc.base64);
  var blob = Utilities.newBlob(
    bytes,
    doc.mime || "application/octet-stream",
    (leadId || "lead") + " - " + safeName
  );
  var folder = documentFolder_();
  var file = folder.createFile(blob);
  return file.getUrl();
}

function documentFolder_() {
  var folders = DriveApp.getFoldersByName(DOC_FOLDER_NAME);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(DOC_FOLDER_NAME);
}

function sendLeadEmail_(data, documentLink) {
  var name = clean_(data.name) || "Someone";
  var email = clean_(data.email);
  var phone = clean_(data.phone) || "Not given";
  var service = clean_(data.service) || "Not selected";
  var message = clean_(data.message);
  var source = clean_(data.source);
  var leadId = clean_(data.leadId);
  var submittedAt = clean_(data.submittedAt) || new Date().toISOString();
  var docName = data.document && data.document.name ? clean_(data.document.name) : "";

  var documentBlock = documentLink
    ? '<a href="' +
      escapeHtml_(documentLink) +
      '" style="display:inline-block;background:#1d4ed8;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:6px;font-weight:bold;">Open document' +
      (docName ? " (" + escapeHtml_(docName) + ")" : "") +
      "</a>"
    : "No file was attached.";

  var html =
    '<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#1e293b;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 12px;"><tr><td align="center">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;">' +
    '<tr><td style="background:#1e3a8a;padding:24px 28px;color:#ffffff;">' +
    '<div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:0.8;">RoyalTech Innovation</div>' +
    '<div style="font-size:22px;font-weight:bold;margin-top:6px;">New website enquiry</div>' +
    "</td></tr>" +
    '<tr><td style="padding:24px 28px 8px 28px;">' +
    '<p style="margin:0 0 6px 0;font-size:16px;"><strong>' +
    escapeHtml_(name) +
    "</strong> sent an enquiry" +
    (service && service !== "Not selected"
      ? " about <strong>" + escapeHtml_(service) + "</strong>"
      : "") +
    ".</p>" +
    '<p style="margin:0;font-size:13px;color:#64748b;">Received ' +
    escapeHtml_(submittedAt) +
    "</p></td></tr>" +
    '<tr><td style="padding:12px 28px 4px 28px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;border-collapse:collapse;">' +
    row_("Name", escapeHtml_(name)) +
    row_("Email", '<a href="mailto:' + escapeHtml_(email) + '" style="color:#1d4ed8;">' + escapeHtml_(email) + "</a>") +
    row_("Phone", escapeHtml_(phone)) +
    row_("Service", escapeHtml_(service)) +
    row_("Source", escapeHtml_(source)) +
    row_("Message", '<span style="white-space:pre-wrap;">' + escapeHtml_(message) + "</span>") +
    row_("Lead ID", '<span style="font-family:monospace;font-size:12px;">' + escapeHtml_(leadId) + "</span>", true) +
    "</table></td></tr>" +
    '<tr><td style="padding:16px 28px 8px 28px;">' +
    '<div style="font-size:14px;color:#64748b;margin-bottom:8px;">Attached document</div>' +
    '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:14px 16px;font-size:14px;">' +
    documentBlock +
    "</div></td></tr>" +
    '<tr><td style="padding:16px 28px 28px 28px;">' +
    '<p style="margin:0 0 14px 0;font-size:14px;color:#475569;">Reply to this email to answer ' +
    escapeHtml_(name) +
    " directly. The lead is also in your Google Sheet.</p>" +
    '<a href="mailto:' +
    escapeHtml_(email) +
    '?subject=RE:%20Your%20enquiry%20to%20RoyalTech" style="display:inline-block;background:#1e3a8a;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;font-size:14px;">Reply to ' +
    escapeHtml_(name) +
    "</a></td></tr>" +
    '<tr><td style="background:#f8fafc;padding:16px 28px;font-size:12px;color:#94a3b8;border-top:1px solid #e2e8f0;">Automated notification from the RoyalTech website.</td></tr>' +
    "</table></td></tr></table></body></html>";

  MailApp.sendEmail({
    to: NOTIFY_TO,
    subject: "New lead: " + name + (service && service !== "Not selected" ? " - " + service : ""),
    htmlBody: html,
    replyTo: email || undefined,
  });
}

function row_(label, valueHtml, last) {
  var border = last ? "" : "border-bottom:1px solid #e2e8f0;";
  return (
    "<tr><td style=\"padding:10px 0;" +
    border +
    'width:130px;color:#64748b;vertical-align:top;">' +
    label +
    '</td><td style="padding:10px 0;' +
    border +
    '">' +
    valueHtml +
    "</td></tr>"
  );
}

function escapeHtml_(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function clean_(v) {
  var s = v === null || v === undefined ? "" : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
