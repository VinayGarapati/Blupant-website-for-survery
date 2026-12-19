/**
 * BLUPANT Survey -> Google Sheets + Email Notification Script
 * ============================================================
 * Sign in to Google as hr.blupant@gmail.com before setting this up!
 *
 * Setup (takes ~2 minutes):
 *   1. Go to https://sheets.new (signed in as hr.blupant@gmail.com)
 *   2. Rename the sheet to "BLUPANT Survey Responses"
 *   3. Click Extensions -> Apps Script
 *   4. Delete the default code and paste this entire file
 *   5. Click Save (Ctrl+S), then click Deploy -> New deployment
 *   6. Select type: "Web app"
 *      - Execute as: Me (hr.blupant@gmail.com)
 *      - Who has access: Anyone
 *   7. Click Deploy -> Authorize access -> Copy the Web App URL (ends in /exec)
 *   8. Paste that URL into src/config/submission.js (or .env as VITE_GOOGLE_SCRIPT_URL)
 */

const NOTIFY_EMAIL = 'hr.blupant@gmail.com';
const MASTER_TAB_NAME = 'All Responses';

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ok',
      service: 'BLUPANT Survey Receiver',
      notifyEmail: NOTIFY_EMAIL
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const payload = JSON.parse(rawBody);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const roleLabel = payload.roleLabel || 'Survey';
    const roleTabName = payload.sheetTab || roleLabel;
    const timestamp = payload.submittedAtReadable || new Date().toLocaleString('en-IN');
    const fields = payload.fields || {};

    // 1. Append to role-specific tab (e.g., Customers, Nurses, Physicians, Personal Assistants)
    appendRowWithDynamicHeaders(ss, roleTabName, {
      'Submitted At': timestamp,
      'Role': roleLabel,
      ...fields
    });

    // 2. Append to master "All Responses" tab with summary column
    const summaryText = Object.entries(fields)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' | ');

    appendRowWithDynamicHeaders(ss, MASTER_TAB_NAME, {
      'Submitted At': timestamp,
      'Role': roleLabel,
      'Full Name': fields['Full Name'] || '',
      'Contact': fields['Contact (Email/Phone)'] || '',
      'City': fields['City'] || fields['City / Setting'] || fields['City / Areas'] || '',
      'Response Summary': summaryText
    });

    // 3. Send clean formatted email notification to hr.blupant@gmail.com
    sendEmailAlert(roleLabel, timestamp, fields);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'ok',
        message: 'Saved to Google Sheets and emailed ' + NOTIFY_EMAIL
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: err && err.message ? err.message : String(err)
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Ensures the sheet tab exists, auto-adds any new column headers,
 * styles the header row cleanly on creation, and appends the row.
 */
function appendRowWithDynamicHeaders(ss, tabName, record) {
  let sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    sheet = ss.insertSheet(tabName);
  }

  const lastCol = sheet.getLastColumn();
  let headers = lastCol > 0 ? sheet.getRange(1, 1, 1, lastCol).getValues()[0] : [];

  const keys = Object.keys(record);
  const newHeaders = keys.filter((k) => !headers.includes(k));

  if (newHeaders.length > 0) {
    headers = headers.concat(newHeaders);
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setValues([headers]);
    headerRange
      .setBackground('#0E1116')
      .setFontColor('#FFFFFF')
      .setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  const rowValues = headers.map((h) => (record[h] !== undefined ? record[h] : ''));
  sheet.appendRow(rowValues);
}

/**
 * Sends a readable HTML + plain-text alert email to hr.blupant@gmail.com.
 */
function sendEmailAlert(roleLabel, timestamp, fields) {
  const subject = `[BlüPant Survey] New ${roleLabel} Response`;
  const plainLines = [
    `New BLUPANT ${roleLabel} survey response received!`,
    `Submitted At: ${timestamp}`,
    '---------------------------------------------',
    ...Object.entries(fields).map(([k, v]) => `${k}: ${v}`),
    '',
    'View all responses in your Google Sheet.'
  ];

  const htmlRows = Object.entries(fields)
    .map(([k, v]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #E6E7EC;font-weight:600;color:#0E1116;width:36%;vertical-align:top;">${escapeHtml(k)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #E6E7EC;color:#353C4B;vertical-align:top;">${escapeHtml(String(v))}</td>
      </tr>
    `)
    .join('');

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #E6E7EC;border-radius:12px;overflow:hidden;">
      <div style="background:#0E1116;padding:18px 22px;color:#ffffff;">
        <span style="display:inline-block;background:#FF5C00;color:#ffffff;font-size:11px;font-weight:700;padding:4px 10px;border-radius:99px;text-transform:uppercase;letter-spacing:0.08em;">${escapeHtml(roleLabel)}</span>
        <h2 style="margin:10px 0 4px;font-size:20px;">New BlüPant Survey Response</h2>
        <p style="margin:0;font-size:12px;color:#cbd5e1;">Received: ${escapeHtml(timestamp)}</p>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        ${htmlRows}
      </table>
      <div style="padding:14px 22px;background:#FAFAF8;font-size:12px;color:#555D6E;">
        Automatically saved to your <strong>BLUPANT Survey Responses</strong> Google Sheet.
      </div>
    </div>
  `;

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: subject,
    body: plainLines.join('\n'),
    htmlBody: htmlBody
  });
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
