import type { Post } from '../types';

const img = (seed: string) => `https://picsum.photos/seed/${seed}/720/540`;
const avatar = (n: number) => `https://i.pravatar.cc/120?img=${n}`;
const hoursAgo = (n: number) => new Date(Date.now() - n * 3600000).toISOString();
const daysAgo = (n: number) => new Date(Date.now() - n * 86400000).toISOString();

export const POSTS: Post[] = [
  {
    id: 'post-1',
    user: { id: 'u1', name: 'Maya Reyes', avatar: avatar(47) },
    image: img('post-vinyl-crate'),
    caption:
      'crate day!! found a near-mint Mono White Album in a garage sale for $3. nobody in that house knew what they had 😭 my hands were shaking',
    category: 'Vinyl',
    likes: 342,
    comments: [
      {
        id: 'c1',
        user: { id: 'u2', name: 'Frank Adler', avatar: avatar(12) },
        text: '3 DOLLARS?? that is actually criminal lmao congrats',
        createdAt: hoursAgo(5),
      },
      {
        id: 'c2',
        user: { id: 'u3', name: 'Priya Nair', avatar: avatar(65) },
        text: 'check the serial number, lower numbers go for silly money',
        createdAt: hoursAgo(4),
      },
    ],
    createdAt: hoursAgo(6),
  },
  {
    id: 'post-2',
    user: { id: 'u4', name: 'Devon Marsh', avatar: avatar(33) },
    image: img('post-coins'),
    caption: 'month 9 of the silver dollar journey. 63 of 82 Morgan dates down 🦅 the 1893-S is going to hurt but we go again',
    category: 'Coins',
    likes: 187,
    comments: [
      {
        id: 'c3',
        user: { id: 'u5', name: 'Grace Oduya', avatar: avatar(20) },
        text: 'respect the set-building grind. 1893-S is brutal, good luck',
        createdAt: hoursAgo(9),
      },
    ],
    createdAt: hoursAgo(10),
  },
  {
    id: 'post-3',
    user: { id: 'u2', name: 'Frank Adler', avatar: avatar(12) },
    image: img('post-comic-wall'),
    caption: 'finally got my ASM 300 back from CGC. 9.0!! first Venom in the house. the unboxing scream was caught on camera and my dog has not forgiven me',
    category: 'Comics',
    likes: 521,
    comments: [
      {
        id: 'c4',
        user: { id: 'u1', name: 'Maya Reyes', avatar: avatar(47) },
        text: 'the dog sounds justified tbh. congrats!!',
        createdAt: hoursAgo(3),
      },
      {
        id: 'c5',
        user: { id: 'u6', name: 'Tomás Rivera', avatar: avatar(54) },
        text: 'white pages? the centering on 300s is always cursed',
        createdAt: hoursAgo(2),
      },
      {
        id: 'c6',
        user: { id: 'u7', name: 'Hana Suzuki', avatar: avatar(8) },
        text: 'living proof you can have both hobbies and no savings',
        createdAt: hoursAgo(1),
      },
    ],
    createdAt: hoursAgo(11),
  },
  {
    id: 'post-4',
    user: { id: 'u8', name: 'Leo Bianchi', avatar: avatar(29) },
    image: img('post-console-corner'),
    caption: 'the CRT corner is complete for now... SFC + N64 RGB modded via Tim Worthington kit. Mario 64 has never looked this good',
    category: 'Games',
    likes: 264,
    comments: [
      {
        id: 'c7',
        user: { id: 'u7', name: 'Hana Suzuki', avatar: avatar(8) },
        text: 'RGB mod is the way. that scanline look >>',
        createdAt: hoursAgo(7),
      },
    ],
    createdAt: hoursAgo(13),
  },
  {
    id: 'post-5',
    user: { id: 'u5', name: 'Grace Oduya', avatar: avatar(20) },
    image: img('post-vintage-toys'),
    caption: 'inherited my grandpa\'s 60s tin robot collection. this one still waddles and makes the bzzz sound. best thing I own, straight up',
    category: 'Toys',
    likes: 409,
    comments: [
      {
        id: 'c8',
        user: { id: 'u1', name: 'Maya Reyes', avatar: avatar(47) },
        text: 'the waddle AND the buzz?? museum piece',
        createdAt: hoursAgo(6),
      },
      {
        id: 'c9',
        user: { id: 'u9', name: 'Sofia Petrova', avatar: avatar(40) },
        text: 'check the battery door, stick-on labels from the 60s are collectible on their own',
        createdAt: hoursAgo(6),
      },
    ],
    createdAt: hoursAgo(15),
  },
  {
    id: 'post-6',
    user: { id: 'u10', name: 'Aarav Shah', avatar: avatar(63) },
    image: img('post-art-frame'),
    caption: 'framed the artist proof #12/50 today. UV glass, archival mat. it shifts between blue and violet depending on the light — photos do not do it justice',
    category: 'Art',
    likes: 233,
    comments: [
      {
        id: 'c10',
        user: { id: 'u2', name: 'Frank Adler', avatar: avatar(12) },
        text: 'framing is underrated as a skill. looks museum grade',
        createdAt: hoursAgo(8),
      },
    ],
    createdAt: hoursAgo(18),
  },
  {
    id: 'post-7',
    user: { id: 'u6', name: 'Tomás Rivera', avatar: avatar(54) },
    image: img('post-cards-sleeves'),
    caption: 'first charity stream flip: 3 loose vintage boosters became a full base set binder. this page though. the special delivery mew. 🥲',
    category: 'Cards',
    likes: 298,
    comments: [
      {
        id: 'c11',
        user: { id: 'u4', name: 'Devon Marsh', avatar: avatar(33) },
        text: 'special delivery mew is a top 5 modern card no debate',
        createdAt: hoursAgo(5),
      },
    ],
    createdAt: hoursAgo(21),
  },
  {
    id: 'post-8',
    user: { id: 'u9', name: 'Sofia Petrova', avatar: avatar(40) },
    image: img('post-signed-ball'),
    caption: 'found this at an estate sale labeled "old baseball". that is not an old baseball. that is Nolan Ryan. 1979 game-used with COA in the box. $40.',
    category: 'Memorabilia',
    likes: 655,
    comments: [
      {
        id: 'c12',
        user: { id: 'u3', name: 'Priya Nair', avatar: avatar(65) },
        text: 'estate sales are 90% junk and 10% this. incredible find',
        createdAt: hoursAgo(4),
      },
      {
        id: 'c13',
        user: { id: 'u5', name: 'Grace Oduya', avatar: avatar(20) },
        text: 'the COA was IN THE BOX?? they truly did not look. congratulations',
        createdAt: hoursAgo(3),
      },
      {
        id: 'c14',
        user: { id: 'u10', name: 'Aarav Shah', avatar: avatar(63) },
        text: 'I need to know what the listing price was before the bidding war',
        createdAt: hoursAgo(3),
      },
    ],
    createdAt: daysAgo(1),
  },
  {
    id: 'post-9',
    user: { id: 'u3', name: 'Priya Nair', avatar: avatar(65) },
    image: img('post-scifi-shelf'),
    caption: 'organizing the sci-fi shelf. the plan was "just moving the books" and the plan lasted 4 minutes. I fell into reading a 1971 first edition instead. no regrets',
    category: 'Books',
    likes: 176,
    comments: [
      {
        id: 'c15',
        user: { id: 'u8', name: 'Leo Bianchi', avatar: avatar(29) },
        text: 'classic move. the shelf can wait, the story cannot',
        createdAt: hoursAgo(10),
      },
    ],
    createdAt: daysAgo(1),
  },
  {
    id: 'post-10',
    user: { id: 'u7', name: 'Hana Suzuki', avatar: avatar(8) },
    image: img('post-card-room'),
    caption: 'small lotus in a tiny zen garden painted on a 1960s playing card. I collect odd one-offs like this. this one took a year to track down',
    category: 'Cards',
    likes: 191,
    comments: [
      {
        id: 'c16',
        user: { id: 'u9', name: 'Sofia Petrova', avatar: avatar(40) },
        text: 'quirky collections >> the same ten grails everyone has',
        createdAt: daysAgo(1),
      },
    ],
    createdAt: daysAgo(2),
  },
];