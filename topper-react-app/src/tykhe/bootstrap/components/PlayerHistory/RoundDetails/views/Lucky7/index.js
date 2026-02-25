/* eslint-disable react/prop-types */
import React, { useMemo } from 'react';
import { Table, Card } from '@ezugi/primitives';
import { LUCKY_7_BET_TYPES } from '@ezugi/constants';
import { useIntl } from '../../../../../hooks';
import { Container, Header, Section, CardsDisplay, CardWrapper, CardValue, Spacer, WinnerLabel, Winner, getContainerClassName } from './style';
import { getBetList } from './utils';
const UNKNOWN_CARD_NAME = 'Unknownu';
const {
  SEVEN_UP,
  SEVEN,
  SEVEN_DOWN
} = LUCKY_7_BET_TYPES;
const intlSpec = {
  keys: {
    [SEVEN_UP]: 'bets.7_up',
    [SEVEN]: 'bets.7',
    [SEVEN_DOWN]: 'bets.7_down'
  }
};

function Lucky7DetailedHistory({
  totalBet,
  totalWin,
  winningCard = {
    CardName: 'ww',
    CardValue: 0
  },
  winningBetTypes = {},
  bets,
  labels
}) {
  const locales = useIntl(intlSpec);
  const [mainBets, sideBets] = useMemo(() => getBetList(bets), [bets]);
  const containerClassName = useMemo(() => getContainerClassName(mainBets), [mainBets]);
  const winner = winningBetTypes[SEVEN_UP] && locales[SEVEN_UP] || winningBetTypes[SEVEN] && locales[SEVEN] || winningBetTypes[SEVEN_DOWN] && locales[SEVEN_DOWN];
  return /*#__PURE__*/React.createElement(Container, {
    className: containerClassName
  }, /*#__PURE__*/React.createElement(Header, null, /*#__PURE__*/React.createElement(Section, null, winningCard.CardName !== UNKNOWN_CARD_NAME && /*#__PURE__*/React.createElement(CardsDisplay, null, /*#__PURE__*/React.createElement(CardWrapper, null, /*#__PURE__*/React.createElement(Card, {
    name: winningCard.CardName,
    height: "100%"
  })), /*#__PURE__*/React.createElement(Spacer, null), /*#__PURE__*/React.createElement(Spacer, null), /*#__PURE__*/React.createElement(CardValue, null, winningCard.CardValue))), /*#__PURE__*/React.createElement(Spacer, null), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement(WinnerLabel, null, labels.winner), /*#__PURE__*/React.createElement(Winner, null, winner))), /*#__PURE__*/React.createElement(Table, {
    rows: [[labels.betType, labels.bet, labels.win], ...mainBets, ...(sideBets.length > 0 ? [[labels.sidebets], ...sideBets] : []), [labels.total, totalBet, totalWin]]
  }));
}

export default Lucky7DetailedHistory;