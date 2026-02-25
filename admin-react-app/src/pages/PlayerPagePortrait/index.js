import React, { Suspense, useEffect, useMemo, useState } from "react";
import { connect } from "react-redux";
import { applySpec } from "ramda";
import { NavLink } from "react-router-dom";
import bowser from 'bowser';

import { actions } from "../../store"

import {
  betsSelector,
  canPlaceBetsSelector,
  chipsSelector,
  selectedChipSelector,
  tableSelector,
  isLoadedSelector,
  roundIdSelector,
} from "../../store/selectors";

import {
  disabledPerfectPairAndEitherPairSelector,
  disabledPlayerPairAndBankerPairSelector,
  disabledSmallAndBigSelector,
  showStatisticsSelector,
} from '../../store/selectors/config';
import { statisticsDataSelector, } from '../../store/selectors/statistics';

import playersActions from "../../store/actions/players";
import adminActions from "../../store/actions/admin";
import {
  CenterContainer,
  Container,
  inactiveGrid,
  Main,
  tiltedGrid,
} from "./style"

import { useAppState, useIntl, useOrientationChange } from "../../hooks";
import { cardsSelector } from "../../store/selectors/cards";

import { PLAYER, BANKER, TIE, PLAYER_HAND, BANKER_HAND, } from '../../constants/strings';
import CardsHand from "../../components/CardsHand";



import { cx } from "@emotion/css";
import { Provider as PreviewProvider, } from '../../contexts/preview';
import { Provider as StatsProvider, } from '../../contexts/stats';

import { UI_CONFIG, } from '../../uiConfig';
const { DESKTOP, PORTRAIT, } = UI_CONFIG.COMPONENTS.GAMEBOARD;
const { MAIN_BETS, SIDE_BETS, GAME_ID, } = UI_CONFIG;

const { betActions, } = actions;
const gridLocaleKeys = {
  player: 'bets.player',
  tie: 'bets.tie',
  suitedTie: 'bets.suited_tie',
  banker: 'bets.banker',
  dragon: 'bets.dragon',
  tiger: 'bets.tiger',
  bowler: 'bets.bowler',
  batsman: 'bets.batsman',
  playerPair: 'bets.player_pair',
  bankerPair: 'bets.banker_pair',
  perfectPair: 'bets.perfect_pair_b',
  big: 'bets.big',
  small: 'bets.small',
  eitherPair: 'bets.either_pair',
  superSix: 'bets.super_six',
  dragonBonus: 'bets.dragon_bonus',
  playerNatural: 'bets.player_natural',
  bankerNatural: 'bets.banker_natural',
  totals1to4: 'bets.totals_1_to_4',
  totals5to6: 'bets.totals_5_to_6',
  totals7: 'bets.totals_7',
  totals8: 'bets.totals_8',
  totals9: 'bets.totals_9',
  winningTotalTooltip: 'baccarat_ui.winning_total_tooltip',
};

const isHandheld = bowser.mobile || bowser.tablet;


import { SIDEBETS, } from '../../constants/betTypes';
const { SMALL, BIG, PERFECT_PAIR, EITHER_PAIR, PLAYER_PAIR, BANKER_PAIR, } = SIDEBETS;

function PlayerPagePortrait({
  table,
  canPlaceBets,
  placeBet,
  currentChip,
  disabledPerfectPairAndEitherPair,
  disabledPlayerPairAndBankerPair,
  disabledSmallAndBig,
  showStatistics,
  statisticsData,
}) {

  const locales = useIntl({ keys: gridLocaleKeys, });
  const orientation = useOrientationChange();
  const playerKey = 'player';
  const bankerKey = 'banker';

  const [active, setActive] = useState("-1");
  const [{ cards: { banker, player }, },] = useAppState(applySpec({
    cards: cardsSelector,
  }));


  // const isMobilePortrait = orientation === 'portrait' && isHandheld;
  const isMobilePortrait = true;
  const hasSuitedTie = false;
  const { COMPONENT: Grid, PROPS: svgProps, } = isMobilePortrait ? PORTRAIT : DESKTOP;


  const smallAndBigFilter = (sideBet) => !([ SMALL, BIG, ].includes(sideBet) && disabledSmallAndBig);
  const perfectPairAndEitherPairFilter = (sideBet) => !(
    [ PERFECT_PAIR, EITHER_PAIR, ].includes(sideBet)
      && disabledPerfectPairAndEitherPair
  );
  const playerPairAndBankerPairFilter = (sideBet) => !(
    [ PLAYER_PAIR, BANKER_PAIR, ].includes(sideBet)
      && disabledPlayerPairAndBankerPair
  );
  const filters = [ smallAndBigFilter, perfectPairAndEitherPairFilter, playerPairAndBankerPairFilter, ];
  /* The flags in the object from the line below are passed for styling reasons
  and for removing event listeners on disabled side bets.
  For example, when big and small side bets are disabled, perfect pair and either pair containers
  will have to expand and change shape
 */
  const sideBetsToDisable = { disabledSmallAndBig, disabledPerfectPairAndEitherPair, disabledPlayerPairAndBankerPair, };

  const sideBets = useMemo(() => SIDE_BETS
    .filter((sideBet) => filters.every((filter) => filter(sideBet)))
    .map((sideBet) => ({
      id: sideBet,
      ...sideBetsToDisable,
    })), [ sideBetsToDisable, filters, ]);

  const _statisticsData = useMemo(() => {
    const {
      TieCount, TieAmount,
      BankerCount, BankerAmount,
      PlayerCount, PlayerAmount,
      SuitedTieAmount = 0,
    } = statisticsData;

    const total = TieAmount + BankerAmount + PlayerAmount + SuitedTieAmount;
    return {
      TieCount,
      TieAmount,
      BankerCount,
      BankerAmount,
      PlayerCount,
      PlayerAmount,
      TiePercent: (TieAmount * 100) / total,
      BankerPercent: (BankerAmount * 100) / total,
      PlayerPercent: (PlayerAmount * 100) / total,
      ...(hasSuitedTie ? { SuitedTiePercent: (SuitedTieAmount * 100) / total, } : {}),
    };
  }, [ statisticsData, ]);

  console.log(MAIN_BETS)
  console.log(SIDE_BETS)

  return (
    <PreviewProvider>
      <StatsProvider>
        {/* This is GameBoard Container */}
        <Container>
          {/* Center Container */}
          <CenterContainer>
            {/* Main Container */}
            <Main>
              <Suspense fallback={null}>
                <Grid
                  {...{
                    mainBets: MAIN_BETS,
                    sideBets: sideBets,
                    svgProps,
                    placeBet: (type) => placeBet({ type, value: currentChip.value, }),
                    locales,
                    showStatistics,
                    statisticsData: { ..._statisticsData, },
                  }}
                  className={cx({
                    [inactiveGrid]: !canPlaceBets,
                    [tiltedGrid]: isHandheld && !canPlaceBets,
                  })}
                />
              </Suspense>
            </Main>
          </CenterContainer>

        </Container>
      </StatsProvider>
    </PreviewProvider>
  );
}

const mapStateToProps = applySpec({
  table: tableSelector,
  canPlaceBets: canPlaceBetsSelector,
  currentChip: selectedChipSelector,
  bets: betsSelector,
  chips: chipsSelector,
  disabledPerfectPairAndEitherPair: disabledPerfectPairAndEitherPairSelector,
  disabledPlayerPairAndBankerPair: disabledPlayerPairAndBankerPairSelector,
  disabledSmallAndBig: disabledSmallAndBigSelector,
  showStatistics: showStatisticsSelector,
  statisticsData: statisticsDataSelector,
});
const mapDispatchToProps = {
  placeBet: betActions.bet.request,
};
export default connect(mapStateToProps, mapDispatchToProps)(PlayerPagePortrait);
