/**
 * JWT signing secret. Production refuses to start without one so tokens can
 * never be signed with a guessable default.
 */
const DEV_FALLBACK = 'dev-only-insecure-secret';

if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET must be set in production');
}

module.exports = {
  jwtSecret: () => process.env.JWT_SECRET || DEV_FALLBACK,
};
