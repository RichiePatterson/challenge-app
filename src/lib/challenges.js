import { ENABLE_V2_FEATURES } from "./v2config";

// Safe V2 helper for challenge operations.
// NOTE: This is a scaffold. Do NOT call any DB-altering migrations here.
// TODO: Implement Supabase queries for `challenges`, `user_challenges`, and
// `challenge_points_log` once the DB changes are approved and scheduled.

/**
 * List available challenges (dev-only placeholder).
 * Returns an empty array when V2 features are disabled.
 */
export async function listChallenges() {
  if (!ENABLE_V2_FEATURES) return [];
  // TODO: replace with real Supabase call: supabase.from('challenges').select('*')
  return [];
}

export async function getChallenge(id) {
  if (!ENABLE_V2_FEATURES) return null;
  // TODO: replace with real Supabase call to fetch a single challenge
  return null;
}

export default {
  listChallenges,
  getChallenge,
};
