import { describe, expect, it } from 'vitest';
import { sanitize, slugs } from './sanitize.ts';

const links = new Map([['Bow Of Luna', '/weapons/bow-of-luna'], ['Codes', '/wiki/codes']]);
const picture = (file: string) => (file === 'Volt.png' ? '/img/volt.png' : undefined);
const clean = (html: string) => sanitize(html, links, picture);

describe('sanitize', () => {
  it.each([
    ['<p>a<script>alert(1)</script></p>', '<p>a</p>'],
    ['<p onclick="x()">a</p>', '<p>a</p>'],
    ['<img src="x" onerror="x()">', ''],
    ['<a href="javascript:alert(1)">a</a>', '<span>a</span>'],
    ['<a href=" java\nscript:alert(1)">a</a>', '<span>a</span>'],
    ['<a href="data:text/html,x">a</a>', '<span>a</span>'],
    ['<p>a<iframe src="https://e.com"></iframe></p>', '<p>a</p>'],
    ['<div>a<svg><script>x</script></svg><style>p{}</style><form><input></form></div>', '<div>a</div>'],
    ['<p style="background:url(https://e.com/x)">a</p>', '<p>a</p>'],
    ['<p>a<!-- saved 2026-12-29 --></p>', '<p>a</p>'],
  ])('cleans %s', (html, expected) => expect(clean(html)).toBe(expected));

  it('points wiki links at local pages', () => {
    expect(clean('<a href="/wiki/Bow_Of_Luna" title="x">L</a>')).toBe('<a href="/weapons/bow-of-luna">L</a>');
    expect(clean('<a href="https://pixelblade.fandom.com/wiki/codes#New">L</a>')).toBe('<a href="/wiki/codes#New">L</a>');
    expect(clean('<a href="#Top">L</a>')).toBe('<a href="#Top">L</a>');
  });
  it('unlinks wiki pages we do not have, also with a broken address', () => {
    expect(clean('<a href="/wiki/User:Someone">L</a>')).toBe('<span>L</span>');
    expect(clean('<a href="/wiki/%E0%A4%A">L</a>')).toBe('<span>L</span>');
    expect(clean('<a href="//pixelblade.fandom.com/f/p/1">L</a>')).toBe('<span>L</span>');
  });
  it('unlinks picture files on the Fandom image server', () => {
    expect(clean('<a href="https://static.wikia.nocookie.net/p/images/f/f5/Volt.png/revision/latest?cb=1">L</a>')).toBe('<span>L</span>');
  });
  it('keeps outside links without telling them where the visitor came from', () => {
    expect(clean('<a href="https://www.roblox.com/x">L</a>')).toBe('<a href="https://www.roblox.com/x" rel="noopener noreferrer">L</a>');
  });
  it('uses local images only', () => {
    const cdn = 'https://static.wikia.nocookie.net/p/images/f/f5/Volt.png/revision/latest?cb=1';
    expect(clean(`<img alt="Volt" src="data:image/gif;base64,R0" data-src="${cdn}" data-image-key="Volt.png" width="9" height="8">`))
      .toBe('<img src="/img/volt.png" alt="Volt" width="9" height="8" loading="lazy" />');
    expect(clean(`<p>a<img src="${cdn.replace('Volt', 'Other')}" data-image-key="Other.png"></p>`)).toBe('<p>a</p>');
  });
  it('keeps tables and tab labels', () => {
    const html = '<table class="wikitable"><tbody><tr><td colspan="2">a</td></tr></tbody></table><div class="wds-tab__content">b</div>';
    expect(clean(html)).toBe(html);
    expect(clean('<div class="site-header evil">b</div>')).toBe('<div>b</div>');
  });
});

describe('slugs', () => {
  it('gives every title its own safe name', () => {
    expect([...slugs(['Bow Of Luna', '../../etc/passwd', "Dragon's Heart", 'A-B', 'A B', '???'])]).toEqual([
      ['Bow Of Luna', 'bow-of-luna'], ['../../etc/passwd', 'etc-passwd'], ["Dragon's Heart", 'dragon-s-heart'],
      ['A-B', 'a-b'], ['A B', 'a-b-2'], ['???', 'page'],
    ]);
  });
  it('fits the longest titles in a file name, still unique', () => {
    const names = [...slugs(['あ'.repeat(85), 'あ'.repeat(84) + 'い', 'İ'.repeat(127)]).values()];
    expect(new Set(names).size).toBe(3);
    for (const name of names) {
      expect(Buffer.byteLength(`${name}.json`)).toBeLessThanOrEqual(255);
      expect(name).not.toContain('\uFFFD');
    }
  });
});
