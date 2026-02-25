function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

/* eslint-disable react/prop-types */
import React from 'react';
import { cx } from 'react-emotion';
import { Table, Dice } from '@ezugi/primitives';
import { isEmpty } from 'ramda';
import { useIntl } from '../../../../../hooks';
import { Container, Header, Section, DiceDisplay, DiceWrapper, DiceResult, winMultiplierClassName, diceSVGClassName } from './style';
const DICE_PROPS = {
  width: 46,
  height: 46
};
const intlKeys = {
  total: 'general.total',
  noGameResultDetailsMessage: 'general.no_game_result_details_message'
};

function SicBoDetailedHistory({
  totalBet,
  totalWin,
  dices = {},
  bets,
  labels,
  totalDiceValue
}) {
  const locales = useIntl({
    keys: intlKeys
  });
  return /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(Header, null, /*#__PURE__*/React.createElement(Section, null, isEmpty(dices) ? /*#__PURE__*/React.createElement("span", null, locales.noGameResultDetailsMessage) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(DiceDisplay, null, /*#__PURE__*/React.createElement(DiceWrapper, null, /*#__PURE__*/React.createElement(Dice, _extends({
    value: dices.DiceOne,
    className: diceSVGClassName
  }, DICE_PROPS))), /*#__PURE__*/React.createElement(DiceWrapper, null, /*#__PURE__*/React.createElement(Dice, _extends({
    value: dices.DiceTwo,
    className: diceSVGClassName
  }, DICE_PROPS))), /*#__PURE__*/React.createElement(DiceWrapper, null, /*#__PURE__*/React.createElement(Dice, _extends({
    value: dices.DiceThree,
    className: diceSVGClassName
  }, DICE_PROPS)))), /*#__PURE__*/React.createElement(DiceResult, null, `${dices.DiceOne}, ${dices.DiceTwo}, ${dices.DiceThree}: ${locales.total} ${totalDiceValue}`)))), /*#__PURE__*/React.createElement(Table, {
    rows: [[labels.betType, labels.bet, labels.win], ...Object.values(bets).map(b => {
      const hasMultiplier = !!b.multiplier;
      return [/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, b.label), hasMultiplier ? /*#__PURE__*/React.createElement("span", {
        className: winMultiplierClassName
      }, b.multiplier) : null), b.bet, /*#__PURE__*/React.createElement("span", {
        key: b.index,
        className: cx({
          [winMultiplierClassName]: hasMultiplier
        })
      }, b.win)];
    }), [labels.total, totalBet, totalWin]]
  }));
}

export default SicBoDetailedHistory;