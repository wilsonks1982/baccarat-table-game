/* eslint-disable react/prop-types */
import React from 'react';
import { Table, Card } from '../../../../../../primitives';
import { useIntl } from '../../../../../hooks';
import { Container, Header, Section, CardsDisplay, Cards, CardHand, CardHandValue, WinnerFrame } from './style';
const intlKeys = {
  HighCard: 'poker_ui.highcard',
  OnePair: 'poker_ui.onepair',
  TwoPairs: 'poker_ui.twopairs',
  ThreeOfKind: 'poker_ui.threeofkind',
  Straight: 'poker_ui.straight',
  Flush: 'poker_ui.flush',
  FullHouse: 'poker_ui.fullhouse',
  FourOfKind: 'poker_ui.fourofkind',
  StraightFlush: 'poker_ui.straightflush',
  RoyalFlush: 'poker_ui.royalflush',
  MiniRoyal: 'poker_ui.miniroyal',
  Unknown: '\u00a0',
  DealerDisqualified: 'poker_ui.dealerdisqualified',
  playersHand: 'games_ui.players_hand',
  dealersHand: 'games_ui.dealers_hand',
  communityCards: 'games_ui.community_cards'
};

function CasinoHoldemDetailedHistory({
  totalBet,
  totalWin,
  bets,
  labels,
  communityCards,
  playerCards,
  playerHandValue,
  dealerCards,
  dealerHandValue,
  winner
}) {
  const locales = useIntl({
    keys: intlKeys
  });
  return /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(Header, null, /*#__PURE__*/React.createElement(Section, null, winner === 'Player' && /*#__PURE__*/React.createElement(WinnerFrame, null), /*#__PURE__*/React.createElement(CardsDisplay, null, /*#__PURE__*/React.createElement(Cards, {
    viewBox: "0 0 289 208",
    height: "100%",
    "data-e2e": "casinoholdem-round-details-player-cards"
  }, playerCards.map((name, i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    name: name,
    height: "100%",
    width: Card.WIDTH,
    x: i * Card.WIDTH + i
  })))), /*#__PURE__*/React.createElement(CardHand, null, locales.playersHand), /*#__PURE__*/React.createElement(CardHandValue, null, locales[playerHandValue])), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement(CardsDisplay, null, /*#__PURE__*/React.createElement(Cards, {
    viewBox: "0 0 724 208",
    height: "100%",
    "data-e2e": "casinoholdem-round-details-community-cards"
  }, communityCards.map((name, i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    name: name,
    height: "100%",
    width: Card.WIDTH,
    x: i * Card.WIDTH + i
  })))), /*#__PURE__*/React.createElement(CardHand, null, locales.communityCards), /*#__PURE__*/React.createElement(CardHandValue, null, ' ')), /*#__PURE__*/React.createElement(Section, null, winner === 'Dealer' && /*#__PURE__*/React.createElement(WinnerFrame, null), /*#__PURE__*/React.createElement(CardsDisplay, null, /*#__PURE__*/React.createElement(Cards, {
    viewBox: "0 0 289 208",
    height: "100%",
    "data-e2e": "casinoholdem-round-details-dealer-cards"
  }, dealerCards.map((name, i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    name: name,
    height: "100%",
    width: Card.WIDTH,
    x: i * Card.WIDTH + i
  })))), /*#__PURE__*/React.createElement(CardHand, null, locales.dealersHand), /*#__PURE__*/React.createElement(CardHandValue, null, locales[dealerHandValue]))), /*#__PURE__*/React.createElement(Table, {
    rows: [// eslint-hack
    [labels.betType, labels.bet, labels.win], ...Object.values(bets).map(b => [b.label, b.bet, b.win]), [labels.total, totalBet, totalWin]]
  }));
}

export default CasinoHoldemDetailedHistory;