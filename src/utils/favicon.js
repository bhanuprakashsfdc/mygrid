/**
 * Favicon utilities — strictly uses icon URLs provided in src/data/data.js.
 * No third-party favicon APIs are called.
 */

export function getFaviconUrl(website) {
  if (!website || typeof website.icon !== "string") {
    return null;
  }

  const trimmed = website.icon.trim();
  if (!trimmed) {
    return null;
  }

  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }

  return null;
}

export function getDisplayHostname(url) {
  if (!url || typeof url !== "string") {
    return "";
  }

  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./i, "");
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/i, "").split("/")[0] || url;
  }
}
