import { describe, expect, it, vi } from 'vitest';
import { copyText } from './clipboard';

describe('copyText', () => {
  it('copies with the Clipboard API', async () => {
    const legacyCopy = vi.fn(() => true);
    const writeText = vi.fn(async () => {});
    expect(await copyText('a@b.c', { writeText, legacyCopy })).toBe('copied');
    expect(legacyCopy).not.toHaveBeenCalled();
  });

  it('falls back when the clipboard call rejects', async () => {
    const writeText = vi.fn(async () => {
      throw new Error('denied');
    });
    const legacyCopy = vi.fn(() => true);
    expect(await copyText('a@b.c', { writeText, legacyCopy })).toBe('copied');
    expect(legacyCopy).toHaveBeenCalledWith('a@b.c');
  });

  it('falls back when the Clipboard API is missing', async () => {
    expect(await copyText('x', { legacyCopy: () => true })).toBe('copied');
  });

  it('returns failed when both paths fail, without throwing', async () => {
    const writeText = async () => {
      throw new Error('denied');
    };
    await expect(copyText('x', { writeText, legacyCopy: () => false })).resolves.toBe('failed');
    await expect(
      copyText('x', {
        writeText,
        legacyCopy: () => {
          throw new Error('boom');
        },
      }),
    ).resolves.toBe('failed');
    await expect(copyText('x', {})).resolves.toBe('failed');
  });
});
