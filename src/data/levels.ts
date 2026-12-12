// The five levels of the site. Notes say which level they sit on with `level: 1` … `level: 5`.
export interface Level {
  n: number;
  symbol: string; // shown in the left column
  state: string; // the photophysics name
  subject: string;
  short: string; // short subject name for tight spaces
  color: string;
  blurb: string;
  mood: string; // what the electron is doing
}

export const LEVELS: Level[] = [
  {
    n: 1, symbol: 'S₀', state: 'Ground state', subject: 'Linear algebra', short: 'Linear algebra',
    color: '#FF6B5B', mood: 'asleep',
    blurb: 'Built from scratch, because quantum mechanics is written in it.',
  },
  {
    n: 2, symbol: 'S₁', state: 'First excited singlet', subject: 'Quantum mechanics', short: 'Quantum mechanics',
    color: '#FFA64D', mood: 'awake',
    blurb: 'The postulates, then every system that can be solved exactly.',
  },
  {
    n: 3, symbol: 'T₁', state: 'First triplet state', subject: 'Molecular orbital theory', short: 'MO theory',
    color: '#F2DE5C', mood: 'happy',
    blurb: 'Spin enters the story: electrons pair up and bonds form. Getting here takes an intersystem crossing.',
  },
  {
    n: 4, symbol: 'Sₙ', state: 'Rydberg states', subject: 'Physical & inorganic chemistry', short: 'Phys & inorganic',
    color: '#6EE6A0', mood: 'excited',
    blurb: 'Big, diffuse orbits. The subject spreads out here, and each note lists exactly what it needs.',
  },
  {
    n: 5, symbol: 'E > 0', state: 'The continuum', subject: 'Organic & applied chemistry', short: 'Organic & applied',
    color: '#6CB8FF', mood: 'buzzing',
    blurb: 'Past the ionisation limit the electron is free, and so is the chemistry: the reactions and materials you meet every day.',
  },
];

export const VIOLET = '#B497FF';
export const level = (n: number) => LEVELS[n - 1];
