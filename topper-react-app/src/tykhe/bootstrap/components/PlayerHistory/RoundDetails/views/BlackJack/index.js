import React, { Fragment } from 'react';
import { object, array, string, number } from 'prop-types';
import { compose, toUpper, toString, equals, pathOr } from 'ramda';
import DealerCards from './CardsStack/DealerCards';
import Seats from './Seats';
import { DetailsSection, DetailsWrapper as Wrapper, Cards, TableHeader, TableHeaderBlock, TableRow, TableRowBlock, TableFooter, Total, FooterValues, noTopMarginCSS } from './style';
import { useIntl } from '../../../../../hooks';
const intlKeys = {
  InsuranceBet: 'blackjack_ui.insurance_bet_subtotal',
  RegularBet: 'blackjack_ui.regular_bet_subtotal',
  Perfect11: 'blackjack_ui.perfect_eleven_subtotal',
  PerfectPair: 'blackjack_ui.perfect_pair_subtotal',
  '21+3': 'blackjack_ui.twenty_one_subtotal',
  Ten20: 'blackjack_ui.ten_twenty_subtotal',
  SplitBet: 'blackjack_ui.split_bet_subtotal',
  DoubleBet: 'blackjack_ui.double_bet_subtotal'
};

const BlackJackDetailedHistory = props => {
  const {
    dealerCards,
    seats,
    labels,
    bets,
    totalBet,
    totalWin,
    gameId,
    doubleBetActions
  } = props;
  const seatsWithBetDoubled = doubleBetActions.map(({
    SeatID
  }) => compose(toUpper, toString)(SeatID));
  const isUBJ = equals(gameId, 12); // get number from a mapping

  const locales = useIntl({
    keys: intlKeys
  });
  const sidebetsOrder = ['DoubleBet', 'InsuranceBet', 'SplitBet', 'RegularBet'];
  const {
    sidebets,
    winningSidebets
  } = bets.reduce((acc, bet) => ({ ...acc,
    sidebets: [...acc.sidebets, ...bet.sidebets],
    winningSidebets: { ...acc.winningSidebets,
      ...bet.winningSidebets
    }
  }), {
    sidebets: [],
    winningSidebets: {}
  });
  const sortedSidebets = sidebets.sort((a, b) => sidebetsOrder.indexOf(a.BetName) < sidebetsOrder.indexOf(b.BetName) ? 1 : -1);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Wrapper, null, /*#__PURE__*/React.createElement(DetailsSection, {
    style: {
      marginRight: '5px'
    }
  }, /*#__PURE__*/React.createElement(Cards, null, /*#__PURE__*/React.createElement(DealerCards, {
    dealerSeat: dealerCards
  }))), !isUBJ && /*#__PURE__*/React.createElement(DetailsSection, null, /*#__PURE__*/React.createElement(Seats, {
    seats: seats
  }))), !isUBJ && /*#__PURE__*/React.createElement(TableHeader, null, /*#__PURE__*/React.createElement(TableHeaderBlock, null, labels.historyTableHeaderSeat), /*#__PURE__*/React.createElement(TableHeaderBlock, null, labels.historyTableHeaderBetType), /*#__PURE__*/React.createElement(TableHeaderBlock, null, labels.historyTableHeaderCardsScore), /*#__PURE__*/React.createElement(TableHeaderBlock, null, labels.bet), /*#__PURE__*/React.createElement(TableHeaderBlock, null, labels.win)), bets.sort((a, b) => a.seatId < b.seatId ? -1 : 1).map(b => /*#__PURE__*/React.createElement(TableRow, {
    key: b.seatId
  }, !isUBJ && /*#__PURE__*/React.createElement(TableRowBlock, null, b.seatId.toUpperCase()), /*#__PURE__*/React.createElement(TableRowBlock, {
    isUBJ
  }, labels.normalBet), /*#__PURE__*/React.createElement(TableRowBlock, {
    isUBJ
  }, /*#__PURE__*/React.createElement(DealerCards, {
    totalSumLabel: seatsWithBetDoubled.includes(compose(toUpper, toString)(b.seatId)) ? labels.doubleLabel : null,
    dealerSeat: b.playerCards
  })), /*#__PURE__*/React.createElement(TableRowBlock, {
    isUBJ
  }, !isUBJ ? b.bet : null), /*#__PURE__*/React.createElement(TableRowBlock, {
    isUBJ
  }, !isUBJ ? b.win : null))), isUBJ && /*#__PURE__*/React.createElement(TableHeader, null, /*#__PURE__*/React.createElement(TableHeaderBlock, null, labels.historyTableHeaderBetType), /*#__PURE__*/React.createElement(TableHeaderBlock, null, labels.historyTableHeaderCardsScore), /*#__PURE__*/React.createElement(TableHeaderBlock, null, labels.bet), /*#__PURE__*/React.createElement(TableHeaderBlock, null, labels.win)), isUBJ && sortedSidebets.map((sideBet, index) => /*#__PURE__*/React.createElement(TableFooter, {
    className: noTopMarginCSS,
    key: index
  }, /*#__PURE__*/React.createElement(Total, {
    isUBJ,
    subTotal: true
  }, locales[sideBet.BetName]), /*#__PURE__*/React.createElement(FooterValues, {
    isUBJ
  }, sideBet.BetAmount), /*#__PURE__*/React.createElement(FooterValues, {
    isUBJ
  }, pathOr(0, [sideBet.BetName, 'WinAmount'], winningSidebets)))), /*#__PURE__*/React.createElement(TableFooter, null, /*#__PURE__*/React.createElement(Total, null, labels.total), /*#__PURE__*/React.createElement(FooterValues, null, totalBet), /*#__PURE__*/React.createElement(FooterValues, null, totalWin)));
};

BlackJackDetailedHistory.propTypes = {
  totalBet: string,
  totalWin: string,
  dealerCards: object,
  seats: array,
  bets: array,
  labels: object,
  gameId: number,
  doubleBetActions: array
};
export default BlackJackDetailedHistory;