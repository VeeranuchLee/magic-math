/* Adaptive difficulty for Story Quiz. Pure state machine, no DOM.
   State is { tier, streak }. Tier stays inside 1..5.
   Right on try 1: streak += 1; at 2, tier += 1 and streak = 0.
   Wrong on try 1: no change (the hint is showing; the question is not over).
   Right on try 2: streak = 0, tier unchanged.
   Wrong on try 2: tier -= 1, streak = 0. */

export function clampTier(tier) {
  const n = Math.round(Number(tier));
  if (!Number.isFinite(n)) return 2;
  if (n < 1) return 1;
  if (n > 5) return 5;
  return n;
}

export function initialState(tier = 2) {
  return { tier: clampTier(tier), streak: 0 };
}

/* outcome: { try: 1|2, correct: boolean } */
export function nextState(state, outcome) {
  const tier = clampTier(state && state.tier);
  const streak = state && Number.isFinite(state.streak) ? state.streak : 0;
  const attempt = outcome && outcome.try;
  const correct = !!(outcome && outcome.correct);
  if (attempt === 1 && correct) {
    const nextStreak = streak + 1;
    if (nextStreak >= 2) return { tier: clampTier(tier + 1), streak: 0 };
    return { tier, streak: nextStreak };
  }
  if (attempt === 1 && !correct) return { tier, streak };
  if (attempt === 2 && correct) return { tier, streak: 0 };
  if (attempt === 2 && !correct) return { tier: clampTier(tier - 1), streak: 0 };
  return { tier, streak };
}

/* Points for the tier the question was asked at.
   First-try right: 10 × tier. Second-try right: 5 × tier.
   Answer shown after two tries: 1. A first wrong try scores nothing yet. */
export function points(tier, outcome) {
  const t = clampTier(tier);
  const attempt = outcome && outcome.try;
  const correct = !!(outcome && outcome.correct);
  if (attempt === 1 && correct) return 10 * t;
  if (attempt === 2 && correct) return 5 * t;
  if (attempt === 2 && !correct) return 1;
  return 0;
}
