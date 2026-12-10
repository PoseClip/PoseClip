import { AgeBand, canMessage } from '@/lib/rules/account';

/** Sample people and threads from design/Inbox, Chat and NewMessage (there is no network yet). */
export type Folder = 'Primary' | 'Requests' | 'Sellers';
export const FOLDERS: Folder[] = ['Primary', 'Requests', 'Sellers'];

export interface Person {
  handle: string;
  name: string;
  mono: string;
  bg: string;
  fg: string;
  verified?: boolean;
  /** Second line in the Chat header ("Verified seller · replies in about an hour"). */
  status?: string;
  /** Where the name in the Chat header goes (design: Designer for a shop). */
  profileHref: '/Designer' | '/PersonProfile';
  /** Inputs to the messaging rule (lib/rules/account canMessage). */
  band: AgeBand;
  followsYou: boolean;
  setting: 'everyone' | 'following' | 'nobody';
  /** 18+ accounts that take messages from strangers as a request first. */
  takesRequests?: boolean;
}

export interface Thread {
  id: string;
  folder: Folder;
  person: Person;
  snip: string;
  when: string;
  unread: boolean;
}

export interface Message {
  id: string;
  me: boolean;
  text: string;
  meta: string;
}

const seller = (handle: string, name: string, mono: string, bg: string, fg: string, status: string): Person => ({ handle, name, mono, bg, fg, verified: true, status, profileHref: '/Designer', band: '18+', followsYou: true, setting: 'everyone' });

export const PEOPLE: Record<string, Person> = {
  luneatelier: seller('luneatelier', 'Lune Atelier', 'LA', '#E4DDCD', '#1A1A1A', 'Verified seller · replies in about an hour'),
  support: seller('poseclip', 'POSECLIP Support', 'PC', '#111111', '#FFFFFF', 'Support · replies in about an hour'),
  maisonverre: seller('maisonverre', 'Maison Verre', 'MV', '#1A1A1A', '#FFFFFF', 'Designer · replies in about a day'),
  kobo: seller('kobo', 'Kōbō', 'KŌ', '#5E3D2B', '#FFFFFF', 'Verified seller · replies in about a day'),
  'ava.lune': { handle: 'ava.lune', name: 'ava.lune', mono: 'AL', bg: '#EDEDEA', fg: '#1A1A1A', status: 'Follows you', profileHref: '/PersonProfile', band: '18+', followsYou: true, setting: 'everyone' },
  // A 16–17 account that does not follow you: only people they follow can message them, so the thread is locked.
  'jules.k': { handle: 'jules.k', name: 'jules.k', mono: 'JK', bg: '#BFD8D2', fg: '#1A1A1A', status: 'Under 18 · doesn’t follow you', profileHref: '/PersonProfile', band: '16-17', followsYou: false, setting: 'following' },
  'r.okafor': { handle: 'r.okafor', name: 'r.okafor', mono: 'RO', bg: '#CBCBC7', fg: '#1A1A1A', status: 'Stylist · doesn’t follow you', profileHref: '/PersonProfile', band: '18+', followsYou: false, setting: 'everyone', takesRequests: true },
};

/** design/Inbox.dc.html `M`. */
export const THREADS: Thread[] = [
  { id: 'lune', folder: 'Primary', person: PEOPLE.luneatelier, snip: 'They run true. A 38 is on hold for you until Friday.', when: '9:41', unread: true },
  { id: 'ava', folder: 'Primary', person: PEOPLE['ava.lune'], snip: 'Shared a look: Black Column', when: '8:12', unread: true },
  { id: 'support', folder: 'Primary', person: PEOPLE.support, snip: 'Your order PC-48213 is on its way.', when: 'Yesterday', unread: false },
  { id: 'verre', folder: 'Primary', person: PEOPLE.maisonverre, snip: 'Thank you for the six angles — may we repost?', when: 'Mon', unread: false },
  { id: 'jules', folder: 'Requests', person: PEOPLE['jules.k'], snip: 'Hi! Where is the tank from?', when: 'Sun', unread: true },
  { id: 'okafor', folder: 'Requests', person: PEOPLE['r.okafor'], snip: 'Would love to style you for a shoot', when: 'Sat', unread: false },
  { id: 'lune-order', folder: 'Sellers', person: PEOPLE.luneatelier, snip: 'Order #4821 ships tomorrow.', when: '9:41', unread: true },
  { id: 'kobo', folder: 'Sellers', person: PEOPLE.kobo, snip: 'Restock alert: leather overshirt, M', when: 'Tue', unread: false },
];

export const threadById = (id: string | undefined): Thread => THREADS.find((t) => t.id === id) ?? THREADS[0];
/** The existing thread with this person, if any (NewMessage → Chat). */
export const threadForHandle = (handle: string): Thread | undefined => THREADS.find((t) => t.person.handle === handle);

/** design/Chat.dc.html `BASE`: the Lune Atelier thread. Other threads start from their Inbox snippet. */
export const LUNE_MESSAGES: Message[] = [
  { id: 'b1', me: true, text: 'Hi! Saw your loafers in this look. Do they run true to size? I’m usually a 38.', meta: '9:30' },
  { id: 'b2', me: false, text: 'They run true. Noor is in a 38 too, and that’s the pair in her clip.', meta: '9:38' },
  { id: 'b3', me: false, text: 'I’ve put a 38 on hold for you until Friday.', meta: '9:41' },
];

export function messagesFor(t: Thread): Message[] {
  if (t.id === 'lune') return LUNE_MESSAGES;
  return [{ id: `${t.id}-1`, me: false, text: t.snip, meta: t.when }];
}

export const QUICK_REPLIES = ['Perfect, thank you!', 'Do you have a 39?', 'What’s the return window?'];

export type Reach = 'direct' | 'request' | 'locked';

/**
 * Whether you can write to this person right now:
 *  - direct: the message is delivered;
 *  - request: they take messages from people they don't follow as a request first (NewMessage: "Mira gets a message request first.");
 *  - locked: under 18 and they don't follow you (or they take no messages) — nothing is delivered.
 */
export function reachOf(p: Person): Reach {
  if (canMessage({ recipientBand: p.band, recipientFollowsSender: p.followsYou, recipientSetting: p.setting, blocked: false })) return 'direct';
  if (p.band === '18+' && p.takesRequests) return 'request';
  return 'locked';
}

/** The notice shown in place of the composer when a thread is locked. */
export const lockedCopy = (p: Person) => (p.band === '18+' ? `${p.name} doesn’t take messages from people they don’t follow. Your message won’t be delivered.` : `${p.name} is under 18, so only people they follow can message them. Your message won’t be delivered.`);

/** design/NewMessage.dc.html `P`, with the rule inputs behind each "meta". */
export interface PickPerson extends Person {
  meta: string;
}
export const PICK_PEOPLE: PickPerson[] = [
  { handle: 'noor.wears', name: 'Noor Williams', mono: 'NW', bg: '#E4DDCD', fg: '#1A1A1A', meta: 'You chatted yesterday', profileHref: '/PersonProfile', band: '18+', followsYou: true, setting: 'everyone' },
  { handle: 'ava.lune', name: 'Ava Lune', mono: 'AL', bg: '#D6D1C8', fg: '#1A1A1A', meta: 'Follows you', profileHref: '/PersonProfile', band: '18+', followsYou: true, setting: 'everyone' },
  { handle: 'kofi.m', name: 'Kofi Mensah', mono: 'KM', bg: '#2B2A28', fg: '#FFFFFF', meta: 'Follows you', profileHref: '/PersonProfile', band: '18+', followsYou: true, setting: 'everyone' },
  { handle: 'mira.s', name: 'Mira Sato', mono: 'MS', bg: '#CBCBC7', fg: '#1A1A1A', meta: 'Takes requests from people she doesn’t follow', profileHref: '/PersonProfile', band: '18+', followsYou: false, setting: 'following', takesRequests: true },
  { handle: 'maisonverre', name: 'Maison Verre', mono: 'MV', bg: '#1A1A1A', fg: '#FFFFFF', meta: 'Designer · replies in about a day', profileHref: '/Designer', band: '18+', followsYou: true, setting: 'everyone', verified: true },
  { handle: 'luneatelier', name: 'Lune Atelier', mono: 'LA', bg: '#8E2A22', fg: '#FFFFFF', meta: 'Seller · Lisbon', profileHref: '/Designer', band: '18+', followsYou: true, setting: 'everyone', verified: true },
];
