/**
 * Dummy data. Shapes mirror what the backend services will return
 * (feed-service, interaction-service, stream-service, ai-generation-service)
 * so screens can switch to real API calls later.
 */

export type CoverVariant = 'bars' | 'stripes' | 'moss' | 'ring';

export type Track = {
  id: string;
  title: string;
  creator: string;
  creatorId: string;
  version: number;
  duration: number; // seconds
  cover: CoverVariant;
  plays: number;
  mood: string;
  tags: string[];
  released: string;
};

export const tracks: Track[] = [
  { id: 't1', title: 'Late night notes', creator: 'Nimal Perera', creatorId: 'nimal', version: 3, duration: 124, cover: 'ring', plays: 14100, mood: 'Calm', tags: ['lofi', 'study'], released: '2 weeks ago' },
  { id: 't2', title: 'Monsoon drive', creator: 'Ayesha', creatorId: 'ayesha', version: 1, duration: 108, cover: 'bars', plays: 15900, mood: 'Night drive', tags: ['lofi', 'rain'], released: '5 hours ago' },
  { id: 't3', title: 'Kandy sunrise', creator: 'Tharu', creatorId: 'tharu', version: 2, duration: 151, cover: 'stripes', plays: 18200, mood: 'Happy', tags: ['acoustic'], released: '3 days ago' },
  { id: 't4', title: 'Paper boats', creator: 'Jun', creatorId: 'jun', version: 1, duration: 75, cover: 'moss', plays: 9800, mood: 'Calm', tags: ['piano'], released: '2 days ago' },
  { id: 't5', title: 'Harbour lights', creator: 'Sena', creatorId: 'sena', version: 1, duration: 112, cover: 'ring', plays: 7600, mood: 'Night drive', tags: ['synth'], released: '2 weeks ago' },
  { id: 't6', title: 'Rain on Galle Road', creator: 'Dilan', creatorId: 'dilan', version: 2, duration: 130, cover: 'bars', plays: 4300, mood: 'Rainy', tags: ['lofi', 'rain'], released: '1 week ago' },
  { id: 't7', title: 'Slow tide', creator: 'Mira', creatorId: 'mira', version: 1, duration: 125, cover: 'stripes', plays: 6100, mood: 'Calm', tags: ['ambient'], released: '1 week ago' },
  { id: 't8', title: 'Bus stop lullaby', creator: 'Kavi', creatorId: 'kavi', version: 3, duration: 100, cover: 'moss', plays: 8300, mood: 'Sad', tags: ['piano'], released: '4 days ago' },
  { id: 't9', title: 'Window seat', creator: 'Rae', creatorId: 'rae', version: 1, duration: 142, cover: 'ring', plays: 6900, mood: 'Focus', tags: ['lofi'], released: '6 days ago' },
  { id: 't10', title: 'Tea at four', creator: 'Nimal Perera', creatorId: 'nimal', version: 1, duration: 118, cover: 'bars', plays: 5400, mood: 'Happy', tags: ['jazz'], released: '1 week ago' },
  { id: 't11', title: 'Fog over Ella', creator: 'Sena', creatorId: 'sena', version: 2, duration: 164, cover: 'stripes', plays: 11700, mood: 'Focus', tags: ['ambient'], released: '1 day ago' },
];

export const trackById = (id: string) => tracks.find((t) => t.id === id) ?? tracks[0];

export const moods = ['All', 'Calm', 'Focus', 'Rainy', 'Happy', 'Night drive', 'Workout', 'Sad'];

export const feeds = ['For you', 'Trending', 'New versions', 'Following'] as const;
export type Feed = (typeof feeds)[number];

/** For you: order from the design. */
export const forYou = ['t2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10', 't11'];

/** Trending: rank change since yesterday. 0 = no change, null = new. */
export const trending: { id: string; change: number | null }[] = [
  { id: 't3', change: 2 },
  { id: 't2', change: 5 },
  { id: 't1', change: 0 },
  { id: 't11', change: null },
  { id: 't4', change: -1 },
  { id: 't8', change: 7 },
  { id: 't5', change: -3 },
  { id: 't9', change: 1 },
  { id: 't7', change: -2 },
  { id: 't10', change: null },
];

/** New versions: tracks that got a new version shaped by comments. */
export const newVersions = [
  { id: 't1', note: 'v3 · slower, more piano', when: '2 h' },
  { id: 't11', note: 'v2 · softer drums', when: '1 d' },
  { id: 't3', note: 'v2 · brighter guitar', when: '3 d' },
  { id: 't8', note: 'v3 · shorter intro', when: '4 d' },
  { id: 't6', note: 'v2 · added rain', when: '1 w' },
];

export type Creator = { id: string; name: string; handle: string; initials: string; followers: number };

export const creators: Creator[] = [
  { id: 'nimal', name: 'Nimal Perera', handle: '@nimal.p', initials: 'NP', followers: 3400 },
  { id: 'ayesha', name: 'Ayesha', handle: '@ayesha.wav', initials: 'AY', followers: 2100 },
  { id: 'sena', name: 'Sena', handle: '@sena.sounds', initials: 'SN', followers: 1800 },
  { id: 'jun', name: 'Jun', handle: '@jun.makes', initials: 'JN', followers: 920 },
  { id: 'tharu', name: 'Tharu', handle: '@lofi_tharu', initials: 'TH', followers: 1300 },
  { id: 'rainmaker', name: 'Rainmaker', handle: '@rainmaker', initials: 'RN', followers: 1200 },
  { id: 'dilan', name: 'Dilan', handle: '@dilan.beats', initials: 'DL', followers: 640 },
];

export const following: { creatorId: string; items: { id: string; label: string; isNew: boolean }[] }[] = [
  { creatorId: 'nimal', items: [{ id: 't1', label: 'new v3 · 2 h', isNew: true }, { id: 't10', label: '1 week ago', isNew: false }] },
  { creatorId: 'ayesha', items: [{ id: 't2', label: 'new song · 5 h', isNew: true }] },
  { creatorId: 'sena', items: [{ id: 't11', label: 'new v2 · 1 d', isNew: true }, { id: 't5', label: '2 weeks ago', isNew: false }] },
  { creatorId: 'jun', items: [{ id: 't4', label: 'new song · 2 d', isNew: true }] },
  { creatorId: 'tharu', items: [{ id: 't3', label: 'new v2 · 3 d', isNew: true }] },
];

export const searchSongs = [
  { id: 's1', title: 'Rain on Galle Road', creator: 'Dilan', version: 2, duration: 130, cover: 'bars' as CoverVariant },
  { id: 's2', title: 'Rainy commute mix', creator: 'Ayesha', version: 1, duration: 186, cover: 'stripes' as CoverVariant },
  { id: 's3', title: 'After the rain', creator: 'Sena', version: 1, duration: 151, cover: 'moss' as CoverVariant },
  { id: 's4', title: 'Rain letters', creator: 'Jun', version: 3, duration: 104, cover: 'ring' as CoverVariant },
  { id: 's5', title: 'Monsoon drive', creator: 'Ayesha', version: 1, duration: 108, cover: 'bars' as CoverVariant },
];

export const lyrics = {
  title: 'Last train home',
  sections: [
    {
      label: 'VERSE',
      lines: [
        'Platform lights are fading slow',
        'the carriage hums a quiet low',
        'I count the stations on my hand',
        'the city blurs to rain and sand',
      ],
    },
    {
      label: 'CHORUS',
      lines: ['Carry me home, carry me home', 'through the window, through the foam', 'every stop a little nearer'],
    },
  ],
};

export const about =
  'A slow lofi piece for late study nights. It started as Nimal’s two-minute piano sketch. Listeners asked for a slower tempo and more piano, so v3 keeps the melody and lets the piano lead. Lyrics written with Claude, music by Suno, vocals by Gemini.';

export const madeWith = [
  { role: 'Lyrics', tool: 'Claude', note: 'Wrote two verses and a chorus from the brief' },
  { role: 'Music', tool: 'Suno', note: 'Lofi, 78 bpm, piano lead' },
  { role: 'Voice', tool: 'Gemini', note: 'Soft voice, English' },
];

export type Comment = {
  id: string;
  name: string;
  initials: string;
  when: string;
  text: string;
  likes: number;
  liked?: boolean;
  shaped?: string;
  reply?: boolean;
  creator?: boolean;
  avatar?: 'lime' | 'paper' | 'plain';
};

export const comments: Comment[] = [
  { id: 'c1', name: 'Ayesha', initials: 'AY', when: '2 h', text: 'slower, and more piano please', likes: 9, liked: true, shaped: 'SHAPED V3', avatar: 'lime' },
  { id: 'c2', name: 'Nimal Perera', initials: 'NP', when: '1 h', text: 'Thanks! v3 is slower now, tell me if the piano is enough.', likes: 3, reply: true, creator: true, avatar: 'paper' },
  { id: 'c3', name: 'Jun', initials: 'JN', when: '3 h', text: 'love the melody, keep it', likes: 6 },
  { id: 'c4', name: 'Tharu', initials: 'TH', when: '5 h', text: 'the drums are too loud in the second half', likes: 4 },
  { id: 'c5', name: 'Kavi', initials: 'KM', when: '1 d', text: 'add rain sounds in the intro?', likes: 2 },
  { id: 'c6', name: 'Rae', initials: 'RA', when: '1 d', text: 'perfect for late study nights', likes: 1 },
];

export const quickIdeas = ['Slower', 'More piano', 'Softer drums', 'Add rain', 'Shorter intro'];

export const versions = [
  { v: 3, when: 'Today', summary: '12 comments from 7 people', cover: 'ring' as CoverVariant, changes: ['Slower tempo', 'More piano'], quote: '“slower, and more piano please”', quoteBy: 'Ayesha · and 11 more', current: true },
  { v: 2, when: '3 days ago', summary: '7 comments from 4 people', cover: 'stripes' as CoverVariant, changes: ['Softer drums'] },
  { v: 1, when: '2 weeks ago', summary: 'Original · made with AI by Nimal', cover: 'moss' as CoverVariant, changes: ['First version'] },
];

export type Playlist = { id: string; name: string; count: number; cover: CoverVariant };

export const playlists: Playlist[] = [
  { id: 'p1', name: 'Rainy commute', count: 12, cover: 'stripes' },
  { id: 'p2', name: 'Focus', count: 8, cover: 'bars' },
  { id: 'p3', name: 'Night drive', count: 21, cover: 'ring' },
];

export type AgentStatus = 'done' | 'working' | 'waiting';

export type Agent = {
  id: string;
  role: string;
  setup: string;
  status: AgentStatus;
  doneNote?: string;
  waitingNote?: string;
};

export const brief = 'A slow lofi song about the last train home. Hopeful, rainy.';

export const agents: Agent[] = [
  { id: 'a1', role: 'Songwriter', setup: 'Claude · English · short verses', status: 'done', doneNote: 'DONE · 2 VERSES, 1 CHORUS' },
  { id: 'a2', role: 'Composer', setup: 'takii AI · lofi · 78 bpm · piano', status: 'working', doneNote: 'DONE · 2:04, LOFI' },
  { id: 'a3', role: 'Vocalist', setup: 'takii AI · soft voice · English', status: 'waiting', waitingNote: 'WAITING FOR THE MUSIC', doneNote: 'DONE · SOFT VOICE' },
];

export const vocalistModels = [
  { id: 'takii', name: 'takii AI', note: 'Included' },
  { id: 'eleven', name: 'ElevenLabs voice', note: 'Connect', accent: true },
  { id: 'own', name: 'Your own voice clip', note: 'Upload' },
];

export const voices = ['Soft', 'Warm', 'Bright', 'Duet'];
export const languages = ['English', 'Sinhala', 'Tamil'];

export const stems = ['Beat', 'Bass', 'Piano', 'Voice'] as const;

export const instruments = ['Piano', 'Strings', 'Flute', 'Tabla', 'Guitar', 'Synth pad', 'Sitar', 'Shakers', 'Bass'];

export const refineActions = ['Instrument', 'Change beat', 'Add beat', 'Remove'] as const;

/** Deterministic pseudo-random waveform heights (0..1). */
export function waveform(seed: number, count: number): number[] {
  const out: number[] = [];
  let x = seed * 9301 + 49297;
  for (let i = 0; i < count; i++) {
    x = (x * 9301 + 49297) % 233280;
    const rnd = x / 233280;
    const swell = 0.55 + 0.45 * Math.sin((i / count) * Math.PI * 3 + seed);
    out.push(Math.max(0.15, Math.min(1, swell * (0.5 + rnd * 0.6))));
  }
  return out;
}

export const me = { name: 'Kasun Vithana', initials: 'KV', handle: '@kasun.v' };

export function fmtTime(sec: number) {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function fmtCount(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n);
}
