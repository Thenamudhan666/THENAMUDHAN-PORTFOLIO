import { describe, it, expect } from 'vitest';
import { sanitizeUrl } from './sanitizeUrl';

describe('sanitizeUrl - ECC Security Standards', () => {
  it('allows valid https and http URLs', () => {
    expect(sanitizeUrl('https://github.com/Thenamudhan666')).toBe('https://github.com/Thenamudhan666');
    expect(sanitizeUrl('http://example.com/demo')).toBe('http://example.com/demo');
  });

  it('blocks dangerous javascript: and data: schemes (XSS prevention)', () => {
    expect(sanitizeUrl('javascript:alert("XSS")')).toBe('#');
    expect(sanitizeUrl('data:text/html,<script>alert(1)</script>')).toBe('#');
    expect(sanitizeUrl('vbscript:msgbox(1)')).toBe('#');
  });

  it('allows safe relative paths and anchors', () => {
    expect(sanitizeUrl('/#projects')).toBe('/#projects');
    expect(sanitizeUrl('#contact')).toBe('#contact');
    expect(sanitizeUrl('/resume.pdf')).toBe('/resume.pdf');
  });

  it('handles invalid, empty, or non-string inputs safely', () => {
    expect(sanitizeUrl('')).toBe('#');
    expect(sanitizeUrl(null)).toBe('#');
    expect(sanitizeUrl(undefined)).toBe('#');
    expect(sanitizeUrl(12345)).toBe('#');
    expect(sanitizeUrl({})).toBe('#');
  });

  it('trims surrounding whitespace before validating', () => {
    expect(sanitizeUrl('  https://linkedin.com  ')).toBe('https://linkedin.com');
  });
});
