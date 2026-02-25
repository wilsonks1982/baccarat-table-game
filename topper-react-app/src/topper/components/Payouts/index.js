import React, { useMemo, } from 'react';
import { connect, } from 'react-redux';
import {
  bool, number, object, oneOfType, string,
} from 'prop-types';
import { applySpec, } from 'ramda';
import { Table, } from '../../../tykhe/primitives';
import { selectors, useIntl, } from '../../../tykhe/bootstrap';

import * as BET_TYPES from '../../constants/betTypes';
import { BANKER_WINS_WITH_SIX, SIDE_BETS, } from '../../constants/strings';
import {
  CRICKET_WAR_PAYOUTS,
  DRAGON_BONUS_PAYOUTS,
  DRAGON_TIGER_PAYOUTS,
  KNOCKOUT_PAYOUTS,
  NATURAL_TIE,
  NATURAL_WIN,
  NO_COMISSION_PAYOUTS,
  NON_NATURAL_WIN_BY_EIGHT_POINTS,
  NON_NATURAL_WIN_BY_FOUR_FIVE_POINTS,
  NON_NATURAL_WIN_BY_NINE_POINTS,
  NON_NATURAL_WIN_BY_SIX_SEVEN_POINTS,
  PAYOUTS,
  SUPER_SIX_PAYOUTS,
} from '../../constants';
import { getBetData, } from './utils';
import {
  disabledPerfectPairAndEitherPairSelector,
  disabledPlayerPairAndBankerPairSelector,
  disabledSmallAndBigSelector,
  suitedTieEnabledSelector,
} from '../../store/selectors/config';
import { Container, } from './style';

const { currentLimitsSelector, gameIdSelector, } = selectors;

function getDisplayedBetsAndPayouts(gameId, suitedTieEnabled) {
  const suitedTie = suitedTieEnabled ? [ BET_TYPES.SUITED_TIE, ] : [];
  switch (Number(gameId)) {
  case 20: {
    return {
      bets: [
        BET_TYPES.PLAYER,
        BET_TYPES.BANKER,
        BET_TYPES.TIE,
        SIDE_BETS,
        NATURAL_WIN,
        NATURAL_TIE,
        BET_TYPES.TOTALS_1_TO_4,
        BET_TYPES.TOTALS_5_TO_6,
        BET_TYPES.TOTALS_7,
        BET_TYPES.TOTALS_8,
        BET_TYPES.TOTALS_9,
      ],
      payouts: KNOCKOUT_PAYOUTS,
    };
  }
  case 21: {
    return {
      bets: [
        // newline
        BET_TYPES.PLAYER,
        BET_TYPES.BANKER,
        BET_TYPES.TIE,
        BANKER_WINS_WITH_SIX,
        SIDE_BETS,
        BET_TYPES.SUPER_SIX,
      ],
      payouts: SUPER_SIX_PAYOUTS,
    };
  }
  case 24: {
    return {
      bets: [
        BET_TYPES.DRAGON,
        BET_TYPES.TIGER,
        BET_TYPES.TIE,
        ...suitedTie,
      ],
      payouts: DRAGON_TIGER_PAYOUTS,
    };
  }
  case 25: {
    return {
      bets: [
        BET_TYPES.PLAYER,
        BET_TYPES.BANKER,
        BET_TYPES.TIE,
        BANKER_WINS_WITH_SIX,
        SIDE_BETS,
        BET_TYPES.BIG,
        BET_TYPES.PERFECT_PAIR,
        BET_TYPES.PLAYER_PAIR,
        BET_TYPES.BANKER_PAIR,
        BET_TYPES.EITHER_PAIR,
        BET_TYPES.SMALL,
      ],
      payouts: NO_COMISSION_PAYOUTS,
    };
  }
  case 26: {
    return {
      bets: [
        BET_TYPES.PLAYER,
        BET_TYPES.BANKER,
        BET_TYPES.TIE,
        SIDE_BETS,
        NATURAL_WIN,
        NATURAL_TIE,
        NON_NATURAL_WIN_BY_NINE_POINTS,
        NON_NATURAL_WIN_BY_EIGHT_POINTS,
        NON_NATURAL_WIN_BY_SIX_SEVEN_POINTS,
        NON_NATURAL_WIN_BY_FOUR_FIVE_POINTS,
      ],
      payouts: DRAGON_BONUS_PAYOUTS,
    };
  }
  case 45: {
    return {
      bets: [
        BET_TYPES.BOWLER,
        BET_TYPES.BATSMAN,
        BET_TYPES.TIE,
        ...suitedTie,
      ],
      payouts: CRICKET_WAR_PAYOUTS,
    };
  }
  default: {
    return {
      bets: [
        BET_TYPES.PLAYER,
        BET_TYPES.BANKER,
        BET_TYPES.TIE,
        SIDE_BETS,
        BET_TYPES.BIG,
        BET_TYPES.PERFECT_PAIR,
        BET_TYPES.PLAYER_PAIR,
        BET_TYPES.BANKER_PAIR,
        BET_TYPES.EITHER_PAIR,
        BET_TYPES.SMALL,
      ],
      payouts: PAYOUTS,
    };
  }
  }
}

const isPush = (payout) => payout === 0;
const getBetPayoutLabel = (betPayout) => {
  if (!betPayout) return '';

  return isPush(betPayout) ? 'Push' : `${betPayout}:1`;
};

function Payouts({
  limits,
  gameId,
  disabledSmallAndBig,
  suitedTieEnabled,
  disabledPerfectPairAndEitherPair,
  disabledPlayerPairAndBankerPair,
}) {
  const smallAndBigFilter = (bet) => !(
    [ BET_TYPES.SMALL, BET_TYPES.BIG, ].includes(bet)
      && disabledSmallAndBig
  );
  const perfectPairAndEitherPairFilter = (bet) => !(
    [ BET_TYPES.PERFECT_PAIR, BET_TYPES.EITHER_PAIR, ].includes(bet)
      && disabledPerfectPairAndEitherPair
  );
  const playerPairAndBankerPairFilter = (bet) => !(
    [ BET_TYPES.PLAYER_PAIR, BET_TYPES.BANKER_PAIR, ].includes(bet)
      && disabledPlayerPairAndBankerPair
  );
  const filters = [ smallAndBigFilter, perfectPairAndEitherPairFilter, playerPairAndBankerPairFilter, ];
  const displayedBetsPayouts = useMemo(() => {
    const { bets, payouts, } = getDisplayedBetsAndPayouts(gameId, suitedTieEnabled);

    return bets
      .filter((bet) => filters.every((filter) => filter(bet)))
      .map((name) => getBetData(name, limits, payouts));
  }, [ limits, gameId, suitedTieEnabled, filters, ]);

  const allSideBetsAreDisabled = disabledPerfectPairAndEitherPair
      && disabledPlayerPairAndBankerPair
      && disabledSmallAndBig;
  const locales = useIntl({
    keys: Object.assign(
      {
        min: 'general.min',
        max: 'general.max',
        bet: 'general.bet',
        payout: 'general.payout',
      },
      ...displayedBetsPayouts.map(({ name, locale, }) => ({
        [name]: locale,
      }))
    ),
  });
  const rows = useMemo(
    () => {
      const betsLocales = [ [ locales.bet, locales.min, locales.max, locales.payout, ], ];
      const displayedBetsLocales = displayedBetsPayouts.map(
        ({ name, min, max, payout: betPayout, }, i, displayedPayouts) => {
          if (allSideBetsAreDisabled && i === displayedPayouts.length - 1) return [];

          return [
            locales[name],
            min,
            max,
            getBetPayoutLabel(betPayout),
          ];
        }
      );

      return [
        ...betsLocales,
        ...displayedBetsLocales,
      ];
    },
    [ locales, displayedBetsPayouts, allSideBetsAreDisabled, ]
  );
  const tableProps = {
    rows,
    cellSpacing: 0,
    style: { background: 'none', fontSize: 12, width: '100%', },
  };

  return (
    <Container gameId={gameId}>
      <Table {...tableProps} />
    </Container>
  );
}

Payouts.propTypes = {
  limits: object,
  gameId: oneOfType([ number, string, ]),
  disabledSmallAndBig: bool,
  disabledPerfectPairAndEitherPair: bool,
  disabledPlayerPairAndBankerPair: bool,
  suitedTieEnabled: bool,
};

export default connect(
  applySpec({
    limits: currentLimitsSelector,
    gameId: gameIdSelector,
    disabledSmallAndBig: disabledSmallAndBigSelector,
    disabledPlayerPairAndBankerPair: disabledPlayerPairAndBankerPairSelector,
    disabledPerfectPairAndEitherPair: disabledPerfectPairAndEitherPairSelector,
    suitedTieEnabled: suitedTieEnabledSelector,
  })
)(Payouts);
