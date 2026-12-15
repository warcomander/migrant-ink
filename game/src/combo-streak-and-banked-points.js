// Combo economics: consecutive finds raise the multiplier to x5. Banking
// converts the streak to safe points; pressing on risks it all on the
// next click, because a wrong click resets the streak AND migrates a diff.
export function comboOf(streak) { return Math.min(1 + streak, 5); }
export function findPays(streak) { return 100 * comboOf(streak); }
export function bankPays(streak) { return streak >= 1 ? (comboOf(streak) - 1) * 75 : 0; }
export const HINT_COST = 150;
export const WRONG_SECONDS = 5;
export function yourCallPrices(state) {
  return {
    hint: { cost: HINT_COST, left: state.hintsLeft },
    bank: { pays: bankPays(state.streak), streak: state.streak },
    press: { pays: findPays(state.streak), combo: comboOf(state.streak) },
  };
}
