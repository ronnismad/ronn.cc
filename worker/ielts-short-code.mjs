const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const codePattern = /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{10}$/i;

export function normalizeCode(value) {
  return typeof value === 'string' && codePattern.test(value) ? value.toUpperCase() : null;
}

export function newCode() {
  // Exactly 32 uniformly distributed symbols and 50 bits of randomness.
  return Array.from(crypto.getRandomValues(new Uint8Array(10)), value => alphabet[value & 31]).join('');
}

export const issuePurpose = 'ielts-short-code';

export function aliasService(env) {
  return env.IELTS_CODE_ALIASES.get(env.IELTS_CODE_ALIASES.idFromName('ielts-access-v1'));
}
