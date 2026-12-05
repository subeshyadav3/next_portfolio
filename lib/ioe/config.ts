/**
 * IOE feature configuration.
 *
 * Enabled by default so CI/Edge builds without local .env still prerender /ioe
 * and include /ioe entries in sitemap.xml. Set IOE_ENABLED="false" and
 * NEXT_PUBLIC_IOE_ENABLED="false" to disable public /ioe routes.
 */

export const IOE_ENABLED = process.env.IOE_ENABLED !== "false";

/**
 * Client-visible flag (navbar/footer links). Keep in sync with IOE_ENABLED.
 */
export const IOE_UI_VISIBLE = process.env.NEXT_PUBLIC_IOE_ENABLED !== "false";

/**
 * Toggle direct PDF download buttons across /ioe.
 * Set NEXT_PUBLIC_IOE_DOWNLOADS="false" to keep users studying inside the in-site hub.
 */
export const IOE_DOWNLOADS_ENABLED = process.env.NEXT_PUBLIC_IOE_DOWNLOADS !== "false";

export const IOE_SEMESTERS = ["1", "2", "3", "4", "5", "6", "7", "8"];

export const IOE_DRIVE_SOURCE =
  "https://drive.google.com/drive/folders/1TDxcL8f2q0Jn30A1x0UvVN2brfcpl6Ze";
