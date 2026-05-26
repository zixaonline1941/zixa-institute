export const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzJQfrIb190BeuR_1hfFbh_LFDnoEMD7zJ6GdTr0HWQJRzPnHYu7md9dMjlqz92RONskw/exec";

export type EnquiryPayload = {
  leadType: "academic" | "business";
  fullName: string;
  phoneNumber: string;
  courseInterested: string;
  seoKeywords?: string;
  message: string;
  city: string;
  source: string;
};

export type GoogleScriptResponse = {
  success: boolean;
  message?: string;
  sheet?: string;
  row?: number;
};

let hasWarmedGoogleScript = false;

export function warmGoogleScriptEndpoint() {
  if (
    hasWarmedGoogleScript ||
    GOOGLE_SCRIPT_URL.includes("PASTE_YOUR_GOOGLE_APPS_SCRIPT")
  ) {
    return;
  }

  hasWarmedGoogleScript = true;

  void fetch(GOOGLE_SCRIPT_URL, {
    method: "GET",
    mode: "no-cors",
    cache: "no-store",
  }).catch(() => {
    hasWarmedGoogleScript = false;
  });
}

export async function submitEnquiryToGoogleSheet(
  payload: EnquiryPayload
): Promise<GoogleScriptResponse> {
  if (GOOGLE_SCRIPT_URL.includes("PASTE_YOUR_GOOGLE_APPS_SCRIPT")) {
    throw new Error("Google Apps Script Web App URL is not configured.");
  }

  try {
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors", // This is the crucial part for fire-and-forget
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }).catch(console.error); // Silently catch network errors in background

    // Immediately return success without waiting for Google's slow response
    return {
      success: true,
      message: "Enquiry submitted successfully.",
    };
  } catch {
    throw new Error("Unable to submit enquiry.");
  }
}
