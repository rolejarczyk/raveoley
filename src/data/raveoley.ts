export const site = {
  name: 'Raveoley',
  wordmark: 'RAVEOLEY',
  tag: '852',
  domain: 'https://raveoley.com',
  clipsUrl: 'https://medal.tv/u/raveoley',
  title: 'Raveoley — Heavy Flamethrower Main in THE FINALS',
  description:
    'Raveoley brings relentless Heavy flamethrower pressure to THE FINALS. Explore signature highlights, loadout craft, and verified clips on Medal.',
  disclaimer:
    'Fan-built showcase for Raveoley. Not affiliated with Embark Studios; THE FINALS belongs to its respective owners.',
} as const;

export type RoutePath = '/' | '/clips' | '/about' | '/contact';

export interface RouteMeta {
  path: RoutePath;
  title: string;
  description: string;
  canonical: string;
}

export const routesMeta: Record<RoutePath, RouteMeta> = {
  '/': {
    path: '/',
    title: 'Raveoley — Heavy Flamethrower Main in THE FINALS',
    description:
      'Raveoley brings relentless Heavy flamethrower pressure to THE FINALS. Explore signature highlights, loadout craft, and verified clips on Medal.',
    canonical: 'https://raveoley.com/',
  },
  '/clips': {
    path: '/clips',
    title: 'Clips & Highlights — Raveoley',
    description:
      'Explore Raveoley’s Heavy flamethrower showcase scenes and jump straight into verified gameplay clips on Medal.',
    canonical: 'https://raveoley.com/clips',
  },
  '/about': {
    path: '/about',
    title: 'The Legend — Raveoley',
    description:
      'Meet Raveoley: the silver mullet, gold visor, yellow 852 suit, and Heavy flamethrower philosophy in THE FINALS.',
    canonical: 'https://raveoley.com/about',
  },
  '/contact': {
    path: '/contact',
    title: 'Squad Up — Raveoley',
    description:
      'Send a squad-up request, 1v1 challenge, or clip collaboration note to Raveoley, or head straight to Medal.',
    canonical: 'https://raveoley.com/contact',
  },
};

export interface HighlightItem {
  id: string;
  index: string;
  tag: string;
  title: string;
  summary: string;
  detail: string;
  tactics: string[];
  imageBase: 'action' | 'vault' | 'hero' | 'portrait';
  alt: string;
}

export const highlights: HighlightItem[] = [
  {
    id: 'arena-sweep',
    index: '01',
    tag: 'ARENA PRESSURE',
    title: 'Full-corridor ignition.',
    summary: 'Wide flame coverage that turns every choke point into a no-entry zone.',
    detail:
      'When teams rush a collapsing structure, Raveoley holds the angle until smoke clears and only embers remain. Built around close-range control and fearless forward pacing.',
    tactics: ['Choke-point denial', 'Blind-smoke sweeps', 'Zero-hesitation entry'],
    imageBase: 'action',
    alt: 'Character art of Raveoley unleashing a roaring stream of flames across a ruined arena',
  },
  {
    id: 'cashout-lockdown',
    index: '02',
    tag: 'CASHOUT DEFENSE',
    title: 'Vault lockdown.',
    summary: 'Anchoring the golden cashout box amid crumbling walls and crossfire.',
    detail:
      'Steals fail when the room itself is on fire. Raveoley parks his Heavy frame directly on the objective, forcing attackers to fight through heat, debris, and tight corners.',
    tactics: ['Last-second steal denial', 'Breach punishment', 'Objective anchor'],
    imageBase: 'vault',
    alt: 'Character art of Raveoley guarding a glowing golden cashout vault amid swirling flames',
  },
  {
    id: 'wall-of-fire',
    index: '03',
    tag: 'CLOSE QUARTERS',
    title: 'Wall of fire.',
    summary: 'Relentless trigger pressure that punishes lights and mediums on sight.',
    detail:
      'No panic flicks required when the room is lit edge to edge. Raveoley uses positioning, cover, and sustained burn to turn chaotic third-parties into clean squad wipes.',
    tactics: ['Room-clear tempo', 'Corner pre-fire', 'Multi-target burn'],
    imageBase: 'hero',
    alt: 'Character art of Raveoley in his yellow 852 tactical suit aiming his flamethrower against a wall of fire',
  },
  {
    id: 'the-852-heavy',
    index: '04',
    tag: 'SIGNATURE RIG',
    title: 'Yellow 852. Zero chill.',
    summary: 'Silver mullet, gold visor, and a Heavy kit built exclusively for heat.',
    detail:
      'Unmistakable silhouette in every lobby. If you spot the headband and yellow jumpsuit rounding the corner with a pressurized tank, the cashout already belongs to Raveoley.',
    tactics: ['Iconic Heavy identity', 'Pressurized loadout', 'Medal-ready finishes'],
    imageBase: 'portrait',
    alt: 'Portrait character art of Raveoley wearing his yellow headband, gold visor, silver mullet, and 852 suit',
  },
];

export interface PlaystylePillar {
  index: string;
  label: string;
  title: string;
  copy: string;
}

export const playstylePillars: PlaystylePillar[] = [
  {
    index: '01',
    label: 'DENIAL',
    title: 'Own the close range.',
    copy: 'Seal doorways, melt steals, and force every push to pay a thermal tax.',
  },
  {
    index: '02',
    label: 'PRESENCE',
    title: 'Heavy 852 armor.',
    copy: 'Yellow suit, gold visor, silver mullet—anchored on the objective until the buzzer.',
  },
  {
    index: '03',
    label: 'REPLAY',
    title: 'Clipped on Medal.',
    copy: 'Every chaotic room clear and clutch cashout hold lands unfiltered on Medal.tv.',
  },
];

export const inquiryTypes = [
  'Squad Up in THE FINALS',
  '1v1 / Custom Lobby Challenge',
  'Clip Collab or Co-Stream',
  'Fan Shoutout / Loadout Question',
] as const;
