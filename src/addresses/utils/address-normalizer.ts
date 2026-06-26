const ABBREVIATIONS: Record<string, string> = {
  street: 'st',
  st: 'st',

  avenue: 'ave',
  ave: 'ave',

  road: 'rd',
  rd: 'rd',

  boulevard: 'blvd',
  blvd: 'blvd',

  drive: 'dr',
  dr: 'dr',

  lane: 'ln',
  ln: 'ln',

  court: 'ct',
  ct: 'ct',

  place: 'pl',
  pl: 'pl',

  terrace: 'ter',
  ter: 'ter',

  circle: 'cir',
  cir: 'cir',
};

export function normalizeAddress(address: string): string {
  return address
    .toLowerCase()
    .replace(/[.,]/g, '')
    .split(/\s+/)
    .map(word => ABBREVIATIONS[word] ?? word)
    .join(' ')
    .trim();
}