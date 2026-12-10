import { detectMemorial, enforceVisibility, memorialRestrictions, postingConfirmation } from '../memorial';

describe('Memorial looks are private only', () => {
  test('ticked box wins', () => {
    expect(detectMemorial({ caption: 'Brunch fit', memorialBoxTicked: true })).toEqual({ isMemorial: true, reason: 'box' });
  });
  test.each([
    'RIP Grandma, wearing your coat today',
    'r.i.p. to a legend',
    'In loving memory of my father',
    'What I wore to the celebration of life',
    'Rest in peace 🕊️',
    'Funeral black, done right',
    '#RIPAuntie',
    'Forever in our hearts, Dad',
  ])('caption "%s" is private even when the box is unticked', (caption) => {
    const r = detectMemorial({ caption, memorialBoxTicked: false });
    expect(r.isMemorial).toBe(true);
    expect(r.reason).toBe('text');
  });
  test('tags are checked too', () => {
    expect(detectMemorial({ caption: 'Sunday best', tags: ['#inlovingmemory'] }).isMemorial).toBe(true);
  });
  test('ordinary captions pass', () => {
    for (const c of ['Soft shoulders, one color head to toe.', 'Ripped denim and a trip to the market', 'Gripping heels, scripted night', 'Lost my keys, found this blazer']) {
      expect(detectMemorial({ caption: c }).isMemorial).toBe(false);
    }
  });
  test('visibility is forced private and features are disabled', () => {
    const input = { caption: 'RIP Nana' };
    expect(enforceVisibility('public', input)).toBe('private');
    expect(enforceVisibility('public', { caption: 'Brunch' })).toBe('public');
    const r = memorialRestrictions(input);
    expect(r).toEqual({ canShare: false, canPromote: false, canSponsor: false, canEarnCommission: false, canMarkGifted: false, appearsInFeeds: false });
  });
  test('Posting copy says it was saved privately', () => {
    expect(postingConfirmation({ memorialBoxTicked: true })).toMatch(/Saved privately/);
    expect(postingConfirmation({ caption: 'Brunch' })).toMatch(/followers’ feeds/);
  });
});
