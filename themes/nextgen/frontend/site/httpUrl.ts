// SPDX-License-Identifier: AGPL-3.0-only
export function resolveHttpUrl(source: string | null | undefined, baseUrl: string): string | null {
  if (typeof source !== 'string' || !source.trim()) return null;
  try {
    const url = new URL(source, baseUrl);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}
