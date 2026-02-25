/* eslint-disable react/prop-types */
import React, { useMemo } from 'react';
import { cx } from 'react-emotion';
import { last } from 'ramda';
import { Card, Table } from '@ezugi/primitives';
import { ONE_DAY_TEEN_PATTI_BET_TYPES } from '@ezugi/constants';
import { useIntl } from '../../../../../hooks';
import { blTableCss, CardHand, CardHandValue, Cards, CardsDisplay, Container, Header, Section, WinnerFrame } from './style';
const intlKeys = {
  [ONE_DAY_TEEN_PATTI_BET_TYPES.ONE_PAIR]: 'poker_ui.onepair',
  [ONE_DAY_TEEN_PATTI_BET_TYPES.THREE_OF_A_KIND]: 'poker_ui.threeofkind',
  [ONE_DAY_TEEN_PATTI_BET_TYPES.STRAIGHT]: 'poker_ui.straight',
  [ONE_DAY_TEEN_PATTI_BET_TYPES.FLUSH]: 'poker_ui.flush',
  [ONE_DAY_TEEN_PATTI_BET_TYPES.STRAIGHT_FLUSH]: 'poker_ui.straightflush',
  roundStep1: '1dtp_ui.round_step_1',
  roundStep2: '1dtp_ui.round_step_2',
  roundStep3: '1dtp_ui.round_step_3',
  roundStep4: '1dtp_ui.round_step_4',
  roundStep5: '1dtp_ui.round_step_5',
  roundStep6: '1dtp_ui.round_step_6',
  playerA: 'bets.player_a',
  playerB: 'bets.player_b',
  HighCard: 'poker_ui.highcard',
  ThreeOfKind: 'poker_ui.threeofkind',
  RoyalFlush: 'poker_ui.royalflush',
  Unknown: '\u00a0'
};
/**
 * Component is used for both types of 1DTP game history views: with/without Back & Lay
 */

function OneDayTeenPattiDetailedHistory({
  totalBet,
  totalWin,
  totalLiability,
  bets,
  labels,
  playerACards,
  playerAHand,
  playerBCards,
  playerBHand,
  winner,
  backAndLay
}) {
  const locales = useIntl({
    keys: intlKeys
  });
  const titleRowsPositions = [1]; // default row starting position in table is 1

  const filteredRows = [].concat(...Object.entries(bets).map(([k, v], i) => {
    // keep only round steps with bets
    const roundStepBetRows = Object.values(v || {}).map(b => backAndLay ? ['', /*#__PURE__*/React.createElement("span", {
      "data-bet-type": b.type,
      key: `bet-${b.type}-${i}`
    }, b.label), b.stake, b.liability, b.payout, b.win, ''] : ['', b.label, b.bet, b.payout, b.win, '']); // compute next title row position

    titleRowsPositions.push(last(titleRowsPositions) + roundStepBetRows.length + 1);
    return [['', locales[`roundStep${+k + 1}`], '', '', '', '', ''], ...roundStepBetRows];
  }));
  const {
    headerRow,
    footerRow
  } = useMemo(() => ({
    headerRow: backAndLay ? ['', labels.betType, labels.stake, labels.liability, labels.odds, labels.win, ''] // B&L header
    : ['', labels.betType, labels.bet, labels.odd, labels.win, ''],
    // 1DTP standard header
    footerRow: backAndLay ? ['', labels.total, '', totalLiability, '', totalWin, ''] // B&L footer
    : ['', labels.total, totalBet, '', totalWin, ''] // 1DTP standard footer

  }), [backAndLay, labels.bet, labels.betType, labels.liability, labels.odd, labels.odds, labels.stake, labels.total, labels.win, totalBet, totalLiability, totalWin]);
  const rows = [headerRow, ...filteredRows, footerRow];
  return /*#__PURE__*/React.createElement(Container, {
    titleRowsPositions: titleRowsPositions,
    className: cx({
      [blTableCss]: backAndLay
    })
  }, /*#__PURE__*/React.createElement(Header, null, /*#__PURE__*/React.createElement(Section, null, winner === 'WinPlayerA' && /*#__PURE__*/React.createElement(WinnerFrame, null), /*#__PURE__*/React.createElement(CardsDisplay, null, /*#__PURE__*/React.createElement("span", {
    style: {
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(Cards, {
    viewBox: "0 0 288 208",
    height: "100%",
    "data-e2e": "odtp-round-details-player-cards"
  }, playerACards.map(({
    CardName
  }, i) => /*#__PURE__*/React.createElement(Card, {
    key: `playerACard-${CardName}-${i}`,
    name: CardName,
    height: "100%",
    x: (i - 1) * Card.WIDTH / 2
  })))), /*#__PURE__*/React.createElement(CardHandValue, null, locales[playerAHand])), /*#__PURE__*/React.createElement(CardHand, null, locales.playerA)), /*#__PURE__*/React.createElement(Section, null, winner === 'WinPlayerB' && /*#__PURE__*/React.createElement(WinnerFrame, null), /*#__PURE__*/React.createElement(CardsDisplay, null, /*#__PURE__*/React.createElement("span", {
    style: {
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(Cards, {
    viewBox: "0 0 288 208",
    height: "100%",
    "data-e2e": "odtp-round-details-dealer-cards"
  }, playerBCards.map(({
    CardName
  }, i) => /*#__PURE__*/React.createElement(Card, {
    key: `playerBCard-${CardName}-${i}`,
    name: CardName,
    height: "100%",
    x: (i - 1) * Card.WIDTH / 2
  })))), /*#__PURE__*/React.createElement(CardHandValue, null, locales[playerBHand])), /*#__PURE__*/React.createElement(CardHand, null, locales.playerB))), /*#__PURE__*/React.createElement(Table, {
    rows: rows
  }));
}

export default OneDayTeenPattiDetailedHistory;