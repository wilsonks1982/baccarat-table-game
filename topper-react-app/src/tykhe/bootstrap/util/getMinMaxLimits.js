/* eslint-disable eqeqeq */
export function getMinMaxLimits({ gameId, limits }) {
  try {
    if (gameId == 13) {
      var _limits$Max_Group, _limits$Max_Bet, _limits$Max_Group2;

      // Lucky 7
      return {
        min:
          Math.min(limits.Min_Group1, limits.Min_Bet, limits.Min_Group2) || 0,
        max: Math.max(
          (_limits$Max_Group = limits.Max_Group1) !== null &&
            _limits$Max_Group !== void 0
            ? _limits$Max_Group
            : 0,
          (_limits$Max_Bet = limits.Max_Bet) !== null &&
            _limits$Max_Bet !== void 0
            ? _limits$Max_Bet
            : 0,
          (_limits$Max_Group2 = limits.Max_Group2) !== null &&
            _limits$Max_Group2 !== void 0
            ? _limits$Max_Group2
            : 0
        ),
      };
    }

    if (gameId == 19) {
      var _limits$Max_Group3,
        _limits$Max_Group4,
        _limits$Max_Group5,
        _limits$Max_Group6;

      // 32 Cards
      return {
        min:
          Math.min(
            limits.Min_Group8,
            limits.Min_Group9,
            limits.Min_Group10,
            limits.Min_Group11
          ) || 0,
        max: Math.max(
          (_limits$Max_Group3 = limits.Max_Group8) !== null &&
            _limits$Max_Group3 !== void 0
            ? _limits$Max_Group3
            : 0,
          (_limits$Max_Group4 = limits.Max_Group9) !== null &&
            _limits$Max_Group4 !== void 0
            ? _limits$Max_Group4
            : 0,
          (_limits$Max_Group5 = limits.Max_Group10) !== null &&
            _limits$Max_Group5 !== void 0
            ? _limits$Max_Group5
            : 0,
          (_limits$Max_Group6 = limits.Max_Group11) !== null &&
            _limits$Max_Group6 !== void 0
            ? _limits$Max_Group6
            : 0
        ),
      };
    }
  } catch (error) {}

  return {
    min: limits.Min_Bet,
    max: limits.Max_Bet,
  };
}
