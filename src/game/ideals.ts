import { IdealEntry, IdealId } from '../types';

export const IDEALS_DATA: IdealEntry[] = [
  {
    id: 'hope',
    title: 'HOPE',
    tagline: 'Light beyond the ridge',
    message: 'Even when the path is uncertain and the summit sits in mist, keep moving forward — every step reveals a little more horizon.',
    accent: '#fde047',
    symbol: '✦'
  },
  {
    id: 'willpower',
    title: 'WILLPOWER',
    tagline: 'Steady when the wind rises',
    message: 'The quiet strength to continue showing up long after the first spark of motivation fades.',
    accent: '#fb923c',
    symbol: '◈'
  },
  {
    id: 'moral-justice',
    title: 'MORAL JUSTICE',
    tagline: 'The compass within',
    message: 'Standing by what is fair and humane — especially when shortcuts feel easier or no one else is watching.',
    accent: '#60a5fa',
    symbol: '⚖'
  },
  {
    id: 'destiny',
    title: 'DESTINY',
    tagline: 'Forged, not handed down',
    message: 'Not simply something waiting to be found, but something shaped deliberately through daily choices and craft.',
    accent: '#c084fc',
    symbol: '✧'
  },
  {
    id: 'courage',
    title: 'COURAGE',
    tagline: 'First step into the unknown',
    message: 'Stepping forward with doubts still in your pocket — trying, building, and learning without waiting to feel fearless.',
    accent: '#f87171',
    symbol: '▲'
  },
  {
    id: 'purpose',
    title: 'PURPOSE',
    tagline: 'Why the lantern stays lit',
    message: 'Building things that genuinely help people, solve real problems, and leave a corner of the world a little brighter.',
    accent: '#4ade80',
    symbol: '◎'
  },
  {
    id: 'resilience',
    title: 'RESILIENCE',
    tagline: 'Rooted through every season',
    message: 'Bending with setbacks without breaking, absorbing the lesson from every fall, and rising calmer and wiser.',
    accent: '#f472b6',
    symbol: '❋'
  }
];

export const IDEALS_BY_ID: Record<IdealId, IdealEntry> = IDEALS_DATA.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {} as Record<IdealId, IdealEntry>);
