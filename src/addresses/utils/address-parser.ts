export interface ParsedAddress {
  houseNumber?: string;
  streetName?: string;
  streetSuffix?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

const STREET_SUFFIXES = [
  'st',
  'street',
  'ave',
  'avenue',
  'rd',
  'road',
  'blvd',
  'boulevard',
  'dr',
  'drive',
  'ln',
  'lane',
  'ct',
  'court',
  'cir',
  'circle',
  'pl',
  'place',
  'ter',
  'terrace',
  'way',
  'pkwy',
  'parkway',
];

const STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'
];

export function parseAddress(query: string): ParsedAddress {

  const parsed: ParsedAddress = {};

  if (!query || !query.trim()) {
    return parsed;
  }

  let normalized = query
    .replace(/,/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const tokens = normalized.split(' ');

  // ------------------------
  // House Number
  // ------------------------

  if (tokens.length && /^\d+[A-Za-z]?$/.test(tokens[0])) {
    parsed.houseNumber = tokens.shift();
  }

  // ------------------------
  // ZIP Code
  // ------------------------

  if (
    tokens.length &&
    /^\d{5}(-\d{4})?$/.test(tokens[tokens.length - 1])
  ) {
    parsed.zipCode = tokens.pop();
  }

  // ------------------------
  // State
  // ------------------------

  if (
    tokens.length &&
    STATES.includes(tokens[tokens.length - 1].toUpperCase())
  ) {
    parsed.state = tokens.pop()!.toUpperCase();
  }

  // ------------------------
  // Street Suffix
  // ------------------------

  let suffixIndex = -1;

  for (let i = 0; i < tokens.length; i++) {

    if (
      STREET_SUFFIXES.includes(tokens[i].toLowerCase())
    ) {

      suffixIndex = i;

      parsed.streetSuffix = tokens[i];

      break;
    }
  }

  // ------------------------
  // Street + City
  // ------------------------

  if (suffixIndex >= 0) {

    parsed.streetName = tokens
      .slice(0, suffixIndex)
      .join(' ')
      .trim();

    parsed.city = tokens
      .slice(suffixIndex + 1)
      .join(' ')
      .trim();

  } else {

    if (tokens.length > 2) {

      parsed.streetName = tokens
        .slice(0, tokens.length - 1)
        .join(' ');

      parsed.city = tokens[tokens.length - 1];

    } else {

      parsed.streetName = tokens.join(' ');
    }
  }

  return parsed;
}