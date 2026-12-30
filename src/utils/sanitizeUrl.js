/**
 * Sanitizes URLs to ensure they only use http: or https: protocols,
 * preventing javascript: or other unsafe URI schemes.
 *
 * @param {string} url - The URL to validate and sanitize.
 * @returns {string} - The sanitized safe URL or '#' if invalid.
 */
export function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') {
    return '#';
  }

  const trimmed = url.trim();

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
    return '#';
  } catch {
    // Allow relative URLs starting with / or internal anchors #
    if (trimmed.startsWith('/') || trimmed.startsWith('#')) {
      return trimmed;
    }
    return '#';
  }
}

export default sanitizeUrl;
