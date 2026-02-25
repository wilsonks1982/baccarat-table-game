/* eslint-disable react/prop-types */
import React, { useMemo } from 'react';
import { Table } from '@ezugi/primitives';
import { THIRTY_TWO_CARDS_BET_TYPES } from '@ezugi/constants';
import { useIntl } from '../../../../../hooks';
import { Container, Header, Section, HandContainer, getContainerClassName } from './style';
import { getBetList } from './utils';
import Carousel from './Carousel';
import CardShell from './CardShell';
import HandInfo from './HandInfo';
const {
  EIGHT,
  NINE,
  TEN,
  ELEVEN
} = THIRTY_TWO_CARDS_BET_TYPES;
const intlSpec = {
  keys: {
    [EIGHT]: '32cards_ui.player_8',
    [NINE]: '32cards_ui.player_9',
    [TEN]: '32cards_ui.player_10',
    [ELEVEN]: '32cards_ui.player_11'
  }
};

function ThirtyTwoCardsDetailedHistory({
  totalBet,
  totalWin,
  winningHand,
  cardHands,
  bets,
  labels
}) {
  const locales = useIntl(intlSpec);
  const [mainBets, sideBets] = useMemo(() => getBetList(bets), [bets]);
  const containerClassName = useMemo(() => getContainerClassName(mainBets), [mainBets]);
  cardHands.forEach((hand, index) => {
    hand.isWinningHand = hand.CardHand === winningHand;
    hand.label = locales[hand.CardHand];
    hand.number = index + 8;
  });
  return /*#__PURE__*/React.createElement(Container, {
    className: containerClassName
  }, /*#__PURE__*/React.createElement(Header, null, cardHands.map(hand => /*#__PURE__*/React.createElement(HandContainer, {
    key: hand.CardHand,
    style: {
      borderWidth: hand.isWinningHand ? 1 : 0
    }
  }, /*#__PURE__*/React.createElement(Section, {
    style: {
      height: '65%'
    }
  }, /*#__PURE__*/React.createElement(CardShell, {
    label: hand.number
  }), /*#__PURE__*/React.createElement(Carousel, {
    cards: hand.CardsList
  })), /*#__PURE__*/React.createElement(Section, {
    style: {
      height: '35%',
      marginLeft: '-12px'
    }
  }, /*#__PURE__*/React.createElement(HandInfo, {
    label: hand.label,
    value: hand.CardHandValue
  }))))), /*#__PURE__*/React.createElement(Table, {
    rows: [[labels.betType, labels.bet, labels.win], ...mainBets, ...(sideBets.length > 0 ? [[labels.sidebets], ...sideBets] : []), [labels.total, totalBet, totalWin]]
  }));
}

export default ThirtyTwoCardsDetailedHistory;