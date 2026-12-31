export type CopyResult = 'copied' | 'failed';

export interface ClipboardDeps {
  /** Async Clipboard API, if available. */
  writeText?: (text: string) => Promise<void>;
  /** Legacy fallback (hidden textarea + execCommand). Returns true on success. */
  legacyCopy?: (text: string) => boolean;
}

/** Legacy copy using a hidden textarea and document.execCommand('copy'). */
export function legacyCopy(text: string): boolean {
  if (typeof document === 'undefined') return false;
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.setAttribute('aria-hidden', 'true');
  area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
  document.body.appendChild(area);
  try {
    area.select();
    area.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } finally {
    area.remove();
  }
}

function browserDeps(): ClipboardDeps {
  const clip = typeof navigator !== 'undefined' ? navigator.clipboard : undefined;
  return {
    writeText: clip && typeof clip.writeText === 'function' ? (t) => clip.writeText(t) : undefined,
    legacyCopy,
  };
}

/** Copy text. Never throws. Tries the Clipboard API, then the legacy fallback. */
export async function copyText(text: string, deps: ClipboardDeps = browserDeps()): Promise<CopyResult> {
  if (deps.writeText) {
    try {
      await deps.writeText(text);
      return 'copied';
    } catch {
      // fall through to legacy copy
    }
  }
  if (deps.legacyCopy) {
    try {
      if (deps.legacyCopy(text)) return 'copied';
    } catch {
      // ignore
    }
  }
  return 'failed';
}
