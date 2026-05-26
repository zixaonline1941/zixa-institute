/**
 * ZIXA Accounting Institute - Google Sheets lead backend.
 *
 * Deployment:
 * 1. Paste this file into Extensions > Apps Script.
 * 2. Set SPREADSHEET_ID if the script is not bound to the target Sheet.
 * 3. Deploy as Web App with access "Anyone".
 * 4. Run setupLeadSheets once from Apps Script to create the two lead tabs.
 */

const CONFIG = {
  SPREADSHEET_ID: "", // Optional. Leave blank for a Sheet-bound script.
  ACADEMIC_SHEET_NAME: "Academic Leads",
  BUSINESS_SHEET_NAME: "Business Leads",
  TIMEZONE: "Asia/Kolkata",
};

const HEADERS = [
  "Submit Date",
  "Submit Time",
  "Lead Type",
  "Full Name",
  "Mobile Number",
  "Course / Service Interested",
  "Message",
  "City",
  "Lead Status",
  "Follow-up Date",
  "Counselor Name",
  "Remarks",
  "Source",
];

const STATUS_OPTIONS = [
  "New",
  "Contacted",
  "Interested",
  "Not Interested",
  "Converted",
  "Pending",
  "Follow-up",
];

const BUSINESS_INTERESTS = [
  "gst services",
  "itr filing",
  "msme registration",
  "brn registration",
  "accounting work",
  "payroll processing",
  "accounts finalization",
  "tax consultancy",
];

function doPost(e) {
  const payload = parsePayload_(e);
  validatePayload_(payload);

  const lock = LockService.getScriptLock();

  try {
    if (!lock.tryLock(5000)) {
      throw new Error("Server is busy. Please submit again in a few seconds.");
    }

    const spreadsheet = getSpreadsheet_();
    ensureLeadSheets_(spreadsheet);

    const leadType = getLeadType_(payload);
    const targetSheetName =
      leadType === "business"
        ? CONFIG.BUSINESS_SHEET_NAME
        : CONFIG.ACADEMIC_SHEET_NAME;
    const sheet = ensureLeadSheet_(spreadsheet, targetSheetName);

    const now = new Date();
    const submitDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
    const submitTime = Utilities.formatDate(now, CONFIG.TIMEZONE, "HH:mm:ss");

    const row = [
      submitDate,
      submitTime,
      leadType === "business" ? "Business" : "Academic",
      sanitizeCell_(payload.fullName),
      sanitizeCell_(payload.phoneNumber),
      sanitizeCell_(payload.courseInterested),
      sanitizeCell_(payload.message || ""),
      sanitizeCell_(payload.city || "Chomu"),
      "New",
      "",
      "",
      "",
      sanitizeCell_(payload.source || "Website"),
    ];

    const rowNumber = Math.max(sheet.getLastRow() + 1, 2);
    sheet.getRange(rowNumber, 1, 1, row.length).setValues([row]);
    sheet.getRange(rowNumber, 1).setNumberFormat("dd-mmm-yyyy");
    sheet.getRange(rowNumber, 10).setNumberFormat("dd-mmm-yyyy");
    applyLeadStatusValidationToRange_(sheet.getRange(rowNumber, 9));

    return jsonResponse_({
      success: true,
      message: "Lead saved successfully.",
      sheet: targetSheetName,
      row: rowNumber,
    });
  } catch (error) {
    return jsonResponse_({
      success: false,
      message: error && error.message ? error.message : String(error),
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (error) {
      // Lock may not be acquired if parsing fails early.
    }
  }
}

function setupLeadSheets() {
  const spreadsheet = getSpreadsheet_();
  const academicSheet = ensureLeadSheet_(
    spreadsheet,
    CONFIG.ACADEMIC_SHEET_NAME,
    true
  );
  const businessSheet = ensureLeadSheet_(
    spreadsheet,
    CONFIG.BUSINESS_SHEET_NAME,
    true
  );
  removeBlankExtraSheets_(spreadsheet);

  return {
    success: true,
    sheets: [academicSheet.getName(), businessSheet.getName()],
  };
}

// Backward compatible name for older setup instructions.
function setupLeadDashboard() {
  return setupLeadSheets();
}

function doGet() {
  return jsonResponse_({
    success: true,
    message: "ZIXA Google Apps Script lead backend is running.",
    sheets: [CONFIG.ACADEMIC_SHEET_NAME, CONFIG.BUSINESS_SHEET_NAME],
  });
}

function doOptions() {
  return jsonResponse_({
    success: true,
    message:
      "CORS-safe endpoint. Use POST with text/plain JSON from the website.",
  });
}

function getSpreadsheet_() {
  if (CONFIG.SPREADSHEET_ID) {
    return SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  }

  const activeSpreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!activeSpreadsheet) {
    throw new Error("No spreadsheet found. Add SPREADSHEET_ID in CONFIG.");
  }

  return activeSpreadsheet;
}

function ensureLeadSheets_(spreadsheet) {
  ensureLeadSheet_(spreadsheet, CONFIG.ACADEMIC_SHEET_NAME);
  ensureLeadSheet_(spreadsheet, CONFIG.BUSINESS_SHEET_NAME);
}

function ensureLeadSheet_(spreadsheet, sheetName, forceSetup) {
  let sheet = spreadsheet.getSheetByName(sheetName);
  let needsSetup = Boolean(forceSetup);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
    needsSetup = true;
  }

  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const hasCorrectHeaders = HEADERS.every(
    (header, index) => firstRow[index] === header
  );

  if (!hasCorrectHeaders) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    needsSetup = true;
  }

  if (!sheet.getFilter()) {
    needsSetup = true;
  }

  if (needsSetup) {
    setupLeadSheet_(sheet);
  }

  return sheet;
}

function setupLeadSheet_(sheet) {
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length)
    .setFontWeight("bold")
    .setBackground("#071a38")
    .setFontColor("#ffffff")
    .setHorizontalAlignment("center");

  sheet.autoResizeColumns(1, HEADERS.length);
  sheet.getRange("A:A").setNumberFormat("dd-mmm-yyyy");
  sheet.getRange("J:J").setNumberFormat("dd-mmm-yyyy");

  if (!sheet.getFilter()) {
    sheet.getRange(1, 1, Math.max(sheet.getMaxRows(), 2), HEADERS.length)
      .createFilter();
  }

  applyLeadStatusValidation_(
    sheet.getRange(2, 9, Math.max(sheet.getMaxRows() - 1, 1), 1)
  );
}

function applyLeadStatusValidation_(range) {
  applyLeadStatusValidationToRange_(range);
}

function applyLeadStatusValidationToRange_(range) {
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUS_OPTIONS, true)
    .setAllowInvalid(false)
    .build();

  range.setDataValidation(rule);
}

function removeBlankExtraSheets_(spreadsheet) {
  const requiredNames = [
    CONFIG.ACADEMIC_SHEET_NAME,
    CONFIG.BUSINESS_SHEET_NAME,
  ];

  spreadsheet.getSheets().forEach((sheet) => {
    const name = sheet.getName();
    const isRequired = requiredNames.indexOf(name) !== -1;
    const isBlank = sheet.getLastRow() === 0 && sheet.getLastColumn() === 0;

    if (!isRequired && isBlank && spreadsheet.getSheets().length > 2) {
      spreadsheet.deleteSheet(sheet);
    }
  });
}

function parsePayload_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error("No POST body received.");
  }

  const contents = e.postData.contents;

  try {
    return JSON.parse(contents);
  } catch (error) {
    return {
      leadType: e.parameter.leadType || "",
      fullName: e.parameter.fullName || e.parameter.name || "",
      phoneNumber: e.parameter.phoneNumber || e.parameter.mobile || "",
      courseInterested: e.parameter.courseInterested || e.parameter.course || "",
      message: e.parameter.message || "",
      city: e.parameter.city || "Chomu",
      source: e.parameter.source || "Website",
    };
  }
}

function validatePayload_(payload) {
  if (!payload.fullName) throw new Error("Full Name is required.");
  if (!payload.phoneNumber) throw new Error("Phone Number is required.");
  if (!/^[6-9]\d{9}$/.test(String(payload.phoneNumber))) {
    throw new Error("Phone Number must be 10 digits.");
  }
  if (!payload.courseInterested) {
    throw new Error("Course / Service Interested is required.");
  }
}

function getLeadType_(payload) {
  const explicitType = sanitizeText_(payload.leadType).toLowerCase();
  if (explicitType === "business") return "business";
  if (explicitType === "academic") return "academic";

  const interest = sanitizeText_(payload.courseInterested).toLowerCase();
  const source = sanitizeText_(payload.source).toLowerCase();

  if (
    BUSINESS_INTERESTS.indexOf(interest) !== -1 ||
    source.indexOf("business") !== -1
  ) {
    return "business";
  }

  return "academic";
}

function sanitizeText_(value) {
  return String(value || "").trim().replace(/[<>]/g, "");
}

function sanitizeCell_(value) {
  const text = sanitizeText_(value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
