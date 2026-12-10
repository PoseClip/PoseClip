import { ageBand, parseBirthday, checkUsername, usernameMessage, checkPassword, inviteStatus, generateInviteCode, canMessage, attributedCreator, signUpNext, roleAllowedForBand, canSell } from '../account';

const on = new Date('2026-12-10');

describe('Age', () => {
  test('bands', () => {
    expect(ageBand(new Date('2011-01-01'), on)).toBe('under16');
    expect(ageBand(new Date('2010-12-10'), on)).toBe('16-17');
    expect(ageBand(new Date('2010-12-11'), on)).toBe('under16');
    expect(ageBand(new Date('2008-12-10'), on)).toBe('18+');
    expect(ageBand(new Date('2009-01-01'), on)).toBe('16-17');
  });
  test('birthday parsing', () => {
    expect(parseBirthday('03 / 14 / 2004')?.getFullYear()).toBe(2004);
    expect(parseBirthday('02/30/2004')).toBeNull();
    expect(parseBirthday('0314200')).toBeNull();
  });
  test('sign-up routing', () => {
    expect(signUpNext('under16', 'Stylist', 'us')).toBe('blocked');
    expect(signUpNext('16-17', 'Stylist', 'us')).toBe('ParentConsent');
    expect(signUpNext('18+', 'Brand', 'us')).toBe('ProVerify');
    expect(signUpNext('18+', 'Stylist', 'us')).toBe('Interests');
    expect(signUpNext('18+', 'Stylist', 'eu')).toBe('PrivacyChoices');
    expect(roleAllowedForBand('Creator', '16-17')).toBe(false);
    expect(roleAllowedForBand('Stylist', '16-17')).toBe(true);
    expect(canSell('16-17')).toBe(false);
  });
});

describe('Usernames', () => {
  test('format, reserved, taken, available', () => {
    expect(checkUsername('ab')).toMatchObject({ ok: false, reason: 'format' });
    expect(checkUsername('@Noor Wears')).toEqual({ ok: true, handle: 'noorwears' }); // spaces are stripped as you type
    expect(checkUsername('noor-wears')).toMatchObject({ ok: false, reason: 'format' });
    expect(checkUsername('poseclip')).toMatchObject({ ok: false, reason: 'reserved' });
    expect(checkUsername('Stiqhy')).toMatchObject({ ok: false, reason: 'reserved' });
    expect(checkUsername('noor.wears', ['noor.wears'])).toMatchObject({ ok: false, reason: 'taken' });
    expect(checkUsername('@Noor.Wears2')).toEqual({ ok: true, handle: 'noor.wears2' });
  });
  test('messages use the design copy', () => {
    expect(usernameMessage(checkUsername(''))).toMatch(/3–24 letters/);
    expect(usernameMessage(checkUsername('noor.wears', ['noor.wears']))).toBe('@noor.wears is taken. Try another, like @noor.wears.style');
    expect(usernameMessage(checkUsername('kofi.m'))).toBe('@kofi.m is available');
  });
});

describe('Passwords need 12+ characters', () => {
  test('length', () => {
    expect(checkPassword('short1A').ok).toBe(false);
    expect(checkPassword('twelve-chars').ok).toBe(true);
  });
});

describe('Invites', () => {
  test('codes expire after 14 days and cover 5 people', () => {
    const createdAt = new Date('2026-12-01');
    expect(inviteStatus({ code: 'ABC234', createdAt, used: 2 }, new Date('2026-12-10'))).toMatchObject({ expired: false, seatsLeft: 3, usable: true });
    expect(inviteStatus({ code: 'ABC234', createdAt, used: 5 }, new Date('2026-12-10'))).toMatchObject({ seatsLeft: 0, usable: false });
    expect(inviteStatus({ code: 'ABC234', createdAt, used: 0 }, new Date('2026-12-15'))).toMatchObject({ expired: true, usable: false });
  });
  test('generated codes avoid ambiguous letters', () => {
    const code = generateInviteCode(() => 0.999);
    expect(code).toHaveLength(6);
    expect(code).not.toMatch(/[01IO]/);
  });
});

describe('Messaging', () => {
  test('under-18 accounts can only be messaged by people they follow', () => {
    expect(canMessage({ recipientBand: '16-17', recipientFollowsSender: false, recipientSetting: 'everyone', blocked: false })).toBe(false);
    expect(canMessage({ recipientBand: '16-17', recipientFollowsSender: true, recipientSetting: 'everyone', blocked: false })).toBe(true);
    expect(canMessage({ recipientBand: '18+', recipientFollowsSender: false, recipientSetting: 'everyone', blocked: false })).toBe(true);
    expect(canMessage({ recipientBand: '18+', recipientFollowsSender: false, recipientSetting: 'following', blocked: false })).toBe(false);
    expect(canMessage({ recipientBand: '18+', recipientFollowsSender: true, recipientSetting: 'everyone', blocked: true })).toBe(false);
  });
});

describe('Attribution: 30 days, last look viewed', () => {
  test('picks the most recent view within the window', () => {
    const buy = new Date('2026-12-10');
    const views = [
      { creatorId: 'a', viewedAt: new Date('2026-11-01') },
      { creatorId: 'b', viewedAt: new Date('2026-11-20') },
      { creatorId: 'c', viewedAt: new Date('2026-12-01') },
    ];
    expect(attributedCreator(views, buy)).toBe('c');
    expect(attributedCreator([views[0]], buy)).toBeNull();
  });
});
