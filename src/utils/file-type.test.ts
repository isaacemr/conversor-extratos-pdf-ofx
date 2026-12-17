import { describe, expect, it } from 'vitest';
import { matchesType } from './file-type';

describe('matchesType', () => {
  it.each([
    ['extrato.PDF', '', ['.pdf'], true],
    ['Extrato 01.11 a 30.11', '%PDF-1.4\n...', ['.pdf'], true],
    ['Extrato 01.11 a 30.11', 'texto qualquer', ['.pdf'], false],
    ['extrato novembro', 'OFXHEADER:100\r\nDATA:OFXSGML', ['.ofx', '.qfx'], true],
    ['extrato novembro', '%PDF-1.4', ['.ofx', '.qfx'], false],
  ])('%s', async (name, content, extensions, expected) => {
    expect(await matchesType(new File([content], name), extensions)).toBe(expected);
  });
});
