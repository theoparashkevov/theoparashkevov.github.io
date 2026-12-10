import { describe, expect, it } from 'vitest';
import { editionTitle, editionUrl } from '../src/lib/newsletter';

function fakeEdition(id: string, body = '') {
  return { id, body } as never;
}

describe('editionTitle', () => {
  it('uses the first H1 of the digest body', () => {
    const edition = fakeEdition(
      '2026-12-10',
      '---\ndate: 2026-12-10\n---\n\n# AI & Computer Science Digest — 2026-12-10\n\n## 1. News'
    );
    expect(editionTitle(edition)).toBe('AI & Computer Science Digest — 2026-12-10');
  });

  it('falls back to the id when the body has no H1', () => {
    expect(editionTitle(fakeEdition('2026-12-10', 'Just some text'))).toBe('2026-12-10');
    expect(editionTitle(fakeEdition('2026-12-10', ''))).toBe('2026-12-10');
  });
});

describe('editionUrl', () => {
  it('builds localized edition URLs', () => {
    expect(editionUrl(fakeEdition('2026-12-10'), 'en')).toBe('/newsletter/2026-12-10/');
    expect(editionUrl(fakeEdition('2026-12-10'), 'zh')).toBe('/zh/newsletter/2026-12-10/');
    expect(editionUrl(fakeEdition('2026-12-10'), 'de')).toBe('/de/newsletter/2026-12-10/');
  });
});
