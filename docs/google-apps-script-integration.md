# Google Sheets Lead Backend Setup

This project submits enquiry form data directly from the Next.js frontend to a Google Apps Script Web App. No Node.js backend, Express, MongoDB, Supabase, or server API route is required.

## Form Flow

Website form -> Fetch POST request -> Google Apps Script Web App URL -> Google Sheet -> Dashboard Overview

## Google Sheet Structure

The Apps Script creates and maintains two tabs:

1. `Enquiries Data`
2. `Dashboard Overview`

### Enquiries Data Columns

- Submit Date
- Submit Time
- Full Name
- Mobile Number
- Course Interested
- Message
- City
- Lead Status
- Follow-up Date
- Counselor Name
- Remarks
- Source

`Lead Status` gets a dropdown:

- New
- Contacted
- Interested
- Not Interested
- Converted
- Pending
- Follow-up

The sheet also gets filters on the header row, so you can filter by date, name, mobile number, course, lead status, counselor, and source.

### Dashboard Overview

The dashboard is created with:

- Total Leads
- Today Leads
- This Month Leads
- New Leads
- Contacted Leads
- Interested Leads
- Converted Leads
- Pending Leads
- Not Interested Leads
- Follow-up Leads

It also creates formula-backed summary tables and charts for:

- Leads by Course
- Leads by Status
- Leads by Date
- Leads by Counselor
- Leads by Source

Filter cells are included for:

- Date From
- Date To
- Course Filter
- Lead Status Filter
- Counselor Filter
- Source Filter

## Deployment Guide

1. Create a Google Sheet.
2. Rename the file, for example: `ZIXA Leads Dashboard`.
3. Open `Extensions > Apps Script`.
4. Delete the default code and paste the complete code from `google-apps-script/Code.gs`.
5. If your script is bound to the same Sheet, keep `SPREADSHEET_ID` blank.
6. If you use a standalone Apps Script, paste your Google Sheet ID into:

```js
SPREADSHEET_ID: "YOUR_GOOGLE_SHEET_ID_HERE"
```

7. Click `Save`.
8. Click `Deploy > New deployment`.
9. Select type: `Web app`.
10. Set `Execute as`: `Me`.
11. Set `Who has access`: `Anyone`.
12. Click `Deploy`.
13. Authorize the script permissions.
14. Copy the generated Web App URL. It should end with `/exec`.
15. Open `src/lib/google-sheet.ts` in this Next.js project.
16. Replace:

```ts
export const GOOGLE_SCRIPT_URL =
  "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
```

with your deployed URL:

```ts
export const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";
```

17. Restart the Next.js dev server.
18. Submit a test enquiry from the website.
19. Check the `Enquiries Data` tab. The new lead should appear automatically.
20. Check the `Dashboard Overview` tab. Counts and charts update automatically from formulas.

## Frontend Notes

The Next.js form uses:

- `react-hook-form`
- Fetch API POST request
- Client-side validation
- 10 digit Indian mobile validation
- Loading button state
- Success/error toast message
- Dark blue, gold, and WhatsApp green styling

The frontend sends this JSON payload:

```json
{
  "fullName": "Student Name",
  "phoneNumber": "8440841941",
  "courseInterested": "Tally Prime 7.0 (with GST)",
  "message": "I want course details",
  "city": "Chomu",
  "source": "Website Enquiry Form"
}
```

The request uses `Content-Type: text/plain;charset=utf-8` while sending JSON text. This keeps the request CORS-friendly for Google Apps Script Web Apps and avoids browser preflight issues.
