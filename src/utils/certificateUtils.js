/**
 * Extracts a Google Drive file ID from common Drive share / file URLs.
 */
export const getDriveFileId = (url) => {
  if (!url || typeof url !== 'string') return null;
  const match = url.match(/\/d\/([^/]+)/) || url.match(/id=([^&]+)/);
  return match ? match[1] : null;
};

const UPPERCASE_TOKENS = new Set([
  'ai',
  'ml',
  'aws',
  'sql',
  'api',
  'css',
  'html',
  'cv',
  'llm',
  'nlp',
  'fde',
  'genai',
  'iot',
  'ibm',
  'ui',
  'ux',
  'it',
]);

/**
 * Cleans file-style certificate titles and normalizes all-lowercase strings.
 */
export const formatCertificateTitle = (rawTitle) => {
  const cleaned = (rawTitle || 'Certificate')
    .replace(/\.(pdf|png|jpe?g|webp)$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return 'Certificate';

  // Only auto-title-case strings that are entirely lowercase or all-caps
  const needsCaseFix =
    cleaned === cleaned.toLowerCase() || cleaned === cleaned.toUpperCase();

  if (!needsCaseFix) return cleaned;

  return cleaned
    .split(' ')
    .map((word) => {
      const lower = word.toLowerCase();
      if (UPPERCASE_TOKENS.has(lower)) {
        return lower === 'genai' ? 'GenAI' : lower.toUpperCase();
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
};

/**
 * Classifies a certificate into a visual domain theme so each plaque
 * gets an intentional metallic accent & category badge.
 */
export const classifyCertificate = (cert) => {
  const haystack = `${cert.title || ''} ${cert.issuer || ''}`.toLowerCase();

  if (
    /\b(ai|gen\s*ai|genai|artificial intelligence|ml|machine learning|deep learning|llm|quantum|data|analytics|neural|vision|nlp)\b/.test(
      haystack
    )
  ) {
    return {
      key: 'ai',
      label: 'AI & Data',
      eyebrow: 'CERTIFICATE OF EXCELLENCE',
      accent: '#e6b85c',
      accentSoft: 'rgba(230, 184, 92, 0.16)',
      accentBorder: 'rgba(230, 184, 92, 0.48)',
    };
  }

  if (/\b(cyber\w*|security|network\w*|cisco|ethical|hacking|infosec|pentest|soc)\b/.test(haystack)) {
    return {
      key: 'security',
      label: 'Cyber & Networking',
      eyebrow: 'CERTIFICATE OF COMPLETION',
      accent: '#34d399',
      accentSoft: 'rgba(52, 211, 153, 0.16)',
      accentBorder: 'rgba(52, 211, 153, 0.48)',
    };
  }

  if (
    /\b(cloud|aws|docker|python|java|javascript|react|web|full.?stack|software|code|coding|programming|sql|git|linux|dev\w*)\b/.test(
      haystack
    )
  ) {
    return {
      key: 'engineering',
      label: 'Engineering',
      eyebrow: 'TECHNICAL CREDENTIAL',
      accent: '#38bdf8',
      accentSoft: 'rgba(56, 189, 248, 0.16)',
      accentBorder: 'rgba(56, 189, 248, 0.48)',
    };
  }

  if (/\b(intern\w*|workshop|bootcamp|hackathon|seminar|symposium|traineeship)\b/.test(haystack)) {
    return {
      key: 'experience',
      label: 'Internships & Workshops',
      eyebrow: 'CERTIFICATE OF ACHIEVEMENT',
      accent: '#e06c38',
      accentSoft: 'rgba(224, 108, 56, 0.16)',
      accentBorder: 'rgba(224, 108, 56, 0.48)',
    };
  }

  return {
    key: 'general',
    label: 'Academic & Honors',
    eyebrow: 'VERIFIED CREDENTIAL',
    accent: '#d4af6a',
    accentSoft: 'rgba(212, 175, 106, 0.16)',
    accentBorder: 'rgba(212, 175, 106, 0.45)',
  };
};
