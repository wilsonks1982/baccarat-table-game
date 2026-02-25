function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

import React, { Fragment, useMemo } from 'react';
import { isEmpty } from 'ramda';
import { array, number, object, string, bool } from 'prop-types';
import { cx } from 'react-emotion';
import bowser from 'bowser';
import { Card, Table } from '@ezugi/primitives';
import { CardMultiplier } from '@ezugi/components';
import { useIntl } from '../../../../../hooks';
import { getOTTBetLists } from './utils';
import { Cards, Container, mobileABContainerCSS, OTTHeaderLabel, Header, Section, PlayerName, getOTTContainerClassName, BetMultiplier, multipliedWinAmount, abMainBet, MultipliersHeader, Multipliers } from './style';
const ottKeys = {
  sideBets: 'general.sidebets_label',
  sideBetsSubtitle: 'ottandarbahar_ui.round_details_sidebets_subtitle',
  headerLabel: 'ottandarbahar_ui.round_details_header_label'
};
const ultimateKeys = {
  commission: 'ultimateandarbahar_ui.ultimate_fee',
  multipliers: 'general.multipliers'
};
const isHandheld = bowser.mobile || bowser.tablet;

const AndarBaharDetailedHistory = ({
  gameId,
  totalBet,
  totalWin,
  commission,
  multiplierCards,
  bets,
  hasMainBets,
  labels,
  lastAndarCard,
  jokerCard,
  lastBaharCard,
  cardsDealt,
  winner
}) => {
  const isOTTAB = gameId === 39;
  const isUAB = gameId === 55;
  const intlSpec = useMemo(() => ({
    keys: {
      andar: 'andarbahar_ui.andar',
      bahar: 'andarbahar_ui.bahar',
      joker: 'andarbahar_ui.joker',
      winner: 'general.winner',
      cardsDealt: 'general.cards_dealt',
      ...(isOTTAB ? ottKeys : {}),
      ...(isUAB ? ultimateKeys : {})
    }
  }), [isOTTAB, isUAB]);
  const locales = useIntl(intlSpec);
  let containerClassName = '';
  const rows = [[labels.betType, labels.bet, labels.win]];

  if (isOTTAB) {
    const [sortedMainBets, sortedSideBets] = getOTTBetLists(bets);
    rows.push(...sortedMainBets.map(b => [b.label, b.bet, b.win]));

    if (sortedSideBets.length > 0) {
      rows.push([locales.sideBets], [locales.sideBetsSubtitle]);
      rows.push(...sortedSideBets.map(b => [b.label, b.bet, b.win]));
    }

    containerClassName = getOTTContainerClassName(sortedMainBets.length + 1);
  } else {
    rows.push(...bets.map(b => [/*#__PURE__*/React.createElement(Fragment, {
      key: `bet-name-${b.index}`
    }, /*#__PURE__*/React.createElement("span", {
      className: cx(b.isMainBet && abMainBet)
    }, b.label), b.multiplier && /*#__PURE__*/React.createElement(BetMultiplier, null, b.multiplier, "x")), b.bet, /*#__PURE__*/React.createElement("span", {
      className: cx(b.winnerWithMultiplier && multipliedWinAmount),
      key: b.index
    }, b.win)]));

    if (commission) {
      rows.push([locales.commission, commission, '']);
    }
  }

  rows.push([labels.total, totalBet, totalWin]);
  const cardProps = {
    style: {
      height: '70%',
      width: '50%'
    },
    ...(!isOTTAB && {
      type: Card.CARD_TYPES.SMALL
    })
  };
  return /*#__PURE__*/React.createElement(Container, {
    className: cx(containerClassName, {
      [mobileABContainerCSS]: isHandheld && !isOTTAB
    })
  }, isOTTAB && /*#__PURE__*/React.createElement(OTTHeaderLabel, null, locales.headerLabel), /*#__PURE__*/React.createElement(Header, null, /*#__PURE__*/React.createElement(Section, {
    style: {
      width: '22%'
    }
  }, /*#__PURE__*/React.createElement(Cards, {
    "data-e2e": "andarbahar-round-details-andar-cards"
  }, !isEmpty(lastAndarCard) && /*#__PURE__*/React.createElement(Card, _extends({
    name: lastAndarCard.CardName,
    value: lastAndarCard.CardValue
  }, cardProps))), /*#__PURE__*/React.createElement(PlayerName, {
    className: abMainBet
  }, locales.andar)), /*#__PURE__*/React.createElement(Section, {
    style: {
      width: '22%'
    }
  }, /*#__PURE__*/React.createElement(Cards, {
    "data-e2e": "andarbahar-round-details-bahar-cards"
  }, !isEmpty(jokerCard) && /*#__PURE__*/React.createElement(Card, _extends({
    name: jokerCard.CardName,
    value: jokerCard.CardValue
  }, cardProps))), /*#__PURE__*/React.createElement(PlayerName, {
    className: abMainBet
  }, locales.joker)), /*#__PURE__*/React.createElement(Section, {
    style: {
      width: '22%'
    }
  }, /*#__PURE__*/React.createElement(Cards, {
    "data-e2e": "andarbahar-round-details-bahar-cards"
  }, !isEmpty(lastBaharCard) && /*#__PURE__*/React.createElement(Card, _extends({
    name: lastBaharCard.CardName,
    value: lastBaharCard.CardValue
  }, cardProps))), /*#__PURE__*/React.createElement(PlayerName, {
    className: abMainBet
  }, locales.bahar)), /*#__PURE__*/React.createElement(Section, {
    style: {
      width: '33%'
    }
  }, /*#__PURE__*/React.createElement("h3", null, locales.winner), /*#__PURE__*/React.createElement("h4", null, locales[winner.toLowerCase()]), /*#__PURE__*/React.createElement("h3", null, locales.cardsDealt), /*#__PURE__*/React.createElement("h4", null, cardsDealt))), hasMainBets && !isEmpty(multiplierCards) && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(MultipliersHeader, null, locales.multipliers), /*#__PURE__*/React.createElement(Multipliers, null, multiplierCards.map(({
    cardName,
    value,
    winner: highlight
  }) => /*#__PURE__*/React.createElement(CardMultiplier, {
    animated: false,
    key: cardName,
    cardName,
    value,
    highlight
  })))), /*#__PURE__*/React.createElement(Table, {
    rows: rows
  }));
};

AndarBaharDetailedHistory.propTypes = {
  gameId: number,
  totalBet: string,
  totalWin: string,
  commission: string,
  multiplierCards: array,
  bets: array,
  hasMainBets: bool,
  labels: object,
  lastAndarCard: object,
  jokerCard: object,
  lastBaharCard: object,
  winner: string,
  cardsDealt: number
};
AndarBaharDetailedHistory.defaultProps = {
  gameId: 38,
  totalBet: 0,
  totalWin: 0,
  multiplierCards: [],
  bets: [],
  labels: {},
  lastAndarCard: {},
  jokerCard: {},
  lastBaharCard: {},
  winner: '',
  cardsDealt: 0
};
export default AndarBaharDetailedHistory;