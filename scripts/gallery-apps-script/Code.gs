/**
 * Wedding Gallery — Dedicated Read-Only Google Apps Script Web App
 * Spreadsheet: Wedding Guest List (10ut37P9RY9JyoIdpRg2VLbSEottxHg2AusI9FSyTXXM)
 * Tab: Gallery (columns: display_order, description, image_file — max 8 photos)
 */

const SPREADSHEET_ID = '10ut37P9RY9JyoIdpRg2VLbSEottxHg2AusI9FSyTXXM';
const SHEET_NAME = 'Gallery';
const MAX_PHOTOS = 8;

function getGalleryRows_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    throw new Error('Sheet tab "' + SHEET_NAME + '" was not found.');
  }

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  const headers = values[0].map(function (h) {
    return String(h || '').trim().toLowerCase();
  });

  return values
    .slice(1)
    .map(function (row, index) {
      const item = {};
      headers.forEach(function (key, colIndex) {
        if (key) item[key] = row[colIndex];
      });
      const parsedOrder = Number(item.display_order);
      return {
        display_order: isFinite(parsedOrder) && parsedOrder > 0 ? parsedOrder : index + 1,
        description: String(item.description || '').trim(),
        image_file: String(item.image_file || '').trim()
      };
    })
    .filter(function (row) {
      return Boolean(row.image_file || row.description);
    })
    .sort(function (a, b) {
      return a.display_order - b.display_order;
    })
    .slice(0, MAX_PHOTOS);
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run this function ONCE inside the Google Apps Script editor to trigger
 * Google's OAuth authorization prompt and confirm read access to the Gallery tab.
 */
function authorizeAndTestGallery() {
  const rows = getGalleryRows_();
  Logger.log('Authorized! Loaded ' + rows.length + ' gallery photo(s).');
  Logger.log(JSON.stringify({ success: true, count: rows.length, data: rows }, null, 2));
  return rows;
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action)
      ? String(e.parameter.action).trim()
      : 'gallery';

    if (action && action !== 'gallery') {
      return jsonResponse_({ success: false, message: 'Unsupported action: ' + action });
    }

    const data = getGalleryRows_();
    return jsonResponse_({ success: true, count: data.length, data: data });
  } catch (err) {
    return jsonResponse_({
      success: false,
      message: (err && err.message) ? err.message : 'Unable to load Gallery tab.'
    });
  }
}
