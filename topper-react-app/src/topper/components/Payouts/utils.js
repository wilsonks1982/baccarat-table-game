import { PAYOUTS, } from '../../constants/payouts';
import * as BET_TYPES from '../../constants/betTypes';
import {
  SIDE_BETS,
  BANKER_WINS_WITH_SIX,
  NATURAL_WIN,
  NATURAL_TIE,
  NON_NATURAL_WIN_BY_NINE_POINTS,
  NON_NATURAL_WIN_BY_EIGHT_POINTS,
  NON_NATURAL_WIN_BY_SIX_SEVEN_POINTS,
  NON_NATURAL_WIN_BY_FOUR_FIVE_POINTS,
} from '../../constants/strings';

export function getBetData(name, limits, payouts = PAYOUTS) {
  const sidebetLimits = {
    min: limits.Min_SideBet,
    max: limits.Max_SideBet,
  };

  switch (name) {
  case BET_TYPES.PLAYER:
    return {
      name,
      locale: 'bets.player',
      min: limits.Min_Bet,
      max: limits.Max_Bet,
      payout: payouts[name],
    };
  case BET_TYPES.BANKER:
    return {
      name,
      locale: 'bets.banker',
      min: limits.Min_Bet,
      max: limits.Max_Bet,
      payout: payouts[name],
    };
  case BET_TYPES.DRAGON:
    return {
      name,
      locale: 'bets.dragon',
      min: limits.Min_Bet,
      max: limits.Max_Bet,
      payout: payouts[name],
    };
  case BET_TYPES.TIGER:
    return {
      name,
      locale: 'bets.tiger',
      min: limits.Min_Bet,
      max: limits.Max_Bet,
      payout: payouts[name],
    };
  case BET_TYPES.TIE:
    return {
      name,
      locale: 'bets.tie',
      min: limits.Min_Tie,
      max: limits.Max_Tie,
      payout: payouts[name],
    };
  case BET_TYPES.SUITED_TIE:
    return {
      name,
      locale: 'bets.suited_tie',
      min: limits.Min_Combination,
      max: limits.Max_Combination,
      payout: payouts[name],
    };
  case BET_TYPES.BOWLER:
    return {
      name,
      locale: 'bets.bowler',
      min: limits.Min_Bet,
      max: limits.Max_Bet,
      payout: payouts[name],
    };
  case BET_TYPES.BATSMAN:
    return {
      name,
      locale: 'bets.batsman',
      min: limits.Min_Bet,
      max: limits.Max_Bet,
      payout: payouts[name],
    };
  case BET_TYPES.BIG:
    return {
      name,
      locale: 'bets.big',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.PERFECT_PAIR:
    return {
      name,
      locale: 'bets.perfect_pair_b',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.PLAYER_PAIR:
    return {
      name,
      locale: 'bets.player_pair',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.BANKER_PAIR:
    return {
      name,
      locale: 'bets.banker_pair',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.EITHER_PAIR:
    return {
      name,
      locale: 'bets.either_pair',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.SMALL:
    return {
      name,
      locale: 'bets.small',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.SUPER_SIX:
    return {
      name,
      locale: 'bets.super_six',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case SIDE_BETS:
    return {
      name,
      locale: 'bets.side',
    };
  case BANKER_WINS_WITH_SIX:
    return {
      name,
      locale: 'payouts.banker_wins_with_six',
      payout: payouts[name],
    };
  case NATURAL_WIN:
    return {
      name,
      locale: 'payouts.natural_win',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case NATURAL_TIE:
    return {
      name,
      locale: 'payouts.natural_tie',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case NON_NATURAL_WIN_BY_NINE_POINTS:
    return {
      name,
      locale: 'payouts.non_natural_win_by_nine_points',
      payout: payouts[name],
    };
  case NON_NATURAL_WIN_BY_EIGHT_POINTS:
    return {
      name,
      locale: 'payouts.non_natural_win_by_eight_points',
      payout: payouts[name],
    };
  case NON_NATURAL_WIN_BY_SIX_SEVEN_POINTS:
    return {
      name,
      locale: 'payouts.non_natural_win_by_six_seven_points',
      payout: payouts[name],
    };
  case NON_NATURAL_WIN_BY_FOUR_FIVE_POINTS:
    return {
      name,
      locale: 'payouts.non_natural_win_by_four_five_points',
      payout: payouts[name],
    };
  case BET_TYPES.TOTALS_1_TO_4:
    return {
      name,
      locale: 'payouts.totals_1_to_4',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.TOTALS_5_TO_6:
    return {
      name,
      locale: 'payouts.totals_5_to_6',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.TOTALS_7:
    return {
      name,
      locale: 'payouts.totals_7',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.TOTALS_8:
    return {
      name,
      locale: 'payouts.totals_8',
      payout: payouts[name],
      ...sidebetLimits,
    };
  case BET_TYPES.TOTALS_9: {
    return {
      name,
      locale: 'payouts.totals_9',
      payout: payouts[name],
      ...sidebetLimits,
    };
  }
  default: {
    return { name, min: 0, max: 0, payout: 0, };
  }
  }
}
