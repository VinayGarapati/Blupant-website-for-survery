/**
 * BLUPANT Survey -> Google Sheets Script (Sheets ONLY — No Emails)
 * =================================================================
 * Sign in to Google as hr.blupant@gmail.com before setting this up or updating.
 *
 * To update an existing deployment so emails stop sending:
 *   1. Open your Google Sheet -> Extensions -> Apps Script
 *   2. Replace Code.gs with this entire file and click Save (Ctrl+S)
 *   3. Click Deploy -> Manage deployments -> Edit (pencil icon)
 *   4. Version: "New version" -> Click Deploy
 *   (Your /exec URL stays the exact same!)
 */

const MASTER_TAB_NAME = 'All Responses';

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'ok',
      service: 'BLUPANT Survey Receiver',
      mode: 'sheets_only'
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

    // 1. Append to role-specific tab (Customers, Nurses, Physicians, Personal Assistants)
    appendRowWithDynamicHeaders(ss, roleTabName, {
      'Submitted At': timestamp,
      'Role': roleLabel,
      ...fields
    });

    // 2. Append to master "All Responses" tab (no emails sent!)
    const summaryText = Object.entries(fields)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' | ');

    appendRowWithDynamicHeaders(ss, MASTER_TAB_NAME, {
      'Submitted At': timestamp,
      'Role': roleLabel,
      'Full Name': fields['Full Name'] || '',
      'Mobile Number': fields['Mobile Number'] || fields['Contact (Email/Phone)'] || '',
      'Email Address': fields['Email Address'] || '',
      'City': fields['City'] || fields['City / Setting'] || fields['City / Areas'] || '',
      'Response Summary': summaryText
    });

    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'ok',
        message: 'Saved to Google Sheets'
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
      .setBackground('#172B34')
      .setFontColor('#FFFFFF')
      .setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  const rowValues = headers.map((h) => (record[h] !== undefined ? record[h] : ''));
  sheet.appendRow(rowValues);
}
