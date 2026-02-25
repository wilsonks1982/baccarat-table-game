var _excluded = ["background", "foreground", "roundId", "balance", "onBalanceClick", "balanceButtonTooltip", "totalBet", "lastWin", "style", "className", "sparse", "showBalanceSign"];

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

import React from 'react';
import { cx } from '@emotion/css';
import { string, shape, oneOfType, number, object, func, node, bool } from 'prop-types';
import { Button, Clock, Timer, Bowser, Tooltip } from '../../primitives';
import { mobileFooterStyle, mobileAmountStyle, mobileBalanceWrapperStyle, MobileBalanceLabel, DesktopBalanceLabel, balanceButtonClassName, mobileCenterWrapperStyle, sparseCenterWrapperStyle, mobileTotalBetWrapperStyle, mobileTotalBetLabelStyle, mobileJackpotClassName, StyledFooter, sparseFooterStyle, LeftWrapper, CenterWrapper, RightWrapper, RoundIdWrapper, Amount, BalanceWrapper, BalanceCurrSign, TotalBetWrapper, TotalBetLabel, LastWinWrapper, LastWinLabel, TimerWrapper, ClockWrapper, TotalBetJackpot } from './style';
import { theme } from '../../bootstrap';
import { ChipLabel } from '../Jackpot/ChipLabel';
var palette = theme.palette;
var CLOCK_FORMAT = 'hh:mm'; // eslint-disable-next-line

var renderBalanceLabel = function renderBalanceLabel(_ref) {
  var balance = _ref.balance,
      onBalanceClick = _ref.onBalanceClick,
      balanceButtonTooltip = _ref.balanceButtonTooltip,
      isHandheld = _ref.isHandheld,
      showBalanceSign = _ref.showBalanceSign;
  return isHandheld ? /*#__PURE__*/React.createElement(MobileBalanceLabel, null, balance.label) : onBalanceClick ? /*#__PURE__*/React.createElement(Tooltip, {
    tooltip: balanceButtonTooltip,
    align: "top",
    yOffset: -8
  }, function (_ref2) {
    var onMouseEnter = _ref2.onMouseEnter,
        onMouseLeave = _ref2.onMouseLeave,
        targetRef = _ref2.targetRef;
    return /*#__PURE__*/React.createElement(Button, {
      dense: true,
      transparent: true,
      background: palette.highlight,
      className: balanceButtonClassName,
      onClick: onBalanceClick,
      onMouseEnter: onMouseEnter,
      onMouseLeave: onMouseLeave,
      ref: targetRef,
      "data-e2e": "balance-button"
    }, showBalanceSign && /*#__PURE__*/React.createElement(BalanceCurrSign, null, balance.sign), balance.label);
  }) : /*#__PURE__*/React.createElement(DesktopBalanceLabel, null, showBalanceSign && /*#__PURE__*/React.createElement(BalanceCurrSign, null, balance.sign), balance.label);
};

var Footer = function Footer(_ref3) {
  var background = _ref3.background,
      foreground = _ref3.foreground,
      roundId = _ref3.roundId,
      balance = _ref3.balance,
      onBalanceClick = _ref3.onBalanceClick,
      balanceButtonTooltip = _ref3.balanceButtonTooltip,
      totalBet = _ref3.totalBet,
      lastWin = _ref3.lastWin,
      style = _ref3.style,
      className = _ref3.className,
      sparse = _ref3.sparse,
      showBalanceSign = _ref3.showBalanceSign,
      props = _objectWithoutProperties(_ref3, _excluded);

  var showJackpot = Object.prototype.hasOwnProperty.call(totalBet, 'jackpotTotal');
  return /*#__PURE__*/React.createElement(Bowser, null, function (_ref4) {
    var _cx, _cx2;

    var isHandheld = _ref4.isHandheld;
    return /*#__PURE__*/React.createElement(StyledFooter, _extends({}, props, {
      className: cx((_cx = {}, _defineProperty(_cx, mobileFooterStyle, isHandheld), _defineProperty(_cx, sparseFooterStyle, isHandheld && sparse), _cx), className),
      style: _objectSpread({
        background: background,
        color: foreground
      }, style)
    }), !isHandheld && /*#__PURE__*/React.createElement(LeftWrapper, null, /*#__PURE__*/React.createElement(RoundIdWrapper, {
      "data-e2e": "round-info"
    }, 'ID ', roundId)), /*#__PURE__*/React.createElement(CenterWrapper, {
      className: cx((_cx2 = {}, _defineProperty(_cx2, mobileCenterWrapperStyle, isHandheld), _defineProperty(_cx2, sparseCenterWrapperStyle, isHandheld && sparse), _cx2))
    }, /*#__PURE__*/React.createElement(BalanceWrapper, {
      className: cx(_defineProperty({}, mobileBalanceWrapperStyle, isHandheld))
    }, renderBalanceLabel({
      balance: balance,
      onBalanceClick: onBalanceClick,
      balanceButtonTooltip: balanceButtonTooltip,
      isHandheld: isHandheld,
      showBalanceSign: showBalanceSign
    }), /*#__PURE__*/React.createElement(Amount, {
      className: cx(_defineProperty({}, mobileAmountStyle, isHandheld)),
      "data-e2e": "balance-value"
    }, balance.value)), /*#__PURE__*/React.createElement(TotalBetWrapper, {
      className: cx(_defineProperty({}, mobileTotalBetWrapperStyle, isHandheld))
    }, /*#__PURE__*/React.createElement(TotalBetLabel, {
      className: cx(_defineProperty({}, mobileTotalBetLabelStyle, isHandheld))
    }, totalBet.label), /*#__PURE__*/React.createElement(Amount, {
      className: cx(_defineProperty({}, mobileAmountStyle, isHandheld)),
      "data-e2e": "total-bet-amount"
    }, totalBet.value, showJackpot && /*#__PURE__*/React.createElement(TotalBetJackpot, {
      className: cx(_defineProperty({}, mobileJackpotClassName, isHandheld))
    }, totalBet.jackpotTotal, ' + ', totalBet.jackpotValue, /*#__PURE__*/React.createElement(ChipLabel, {
      viewBox: "4 8 16 8"
    })))), !isHandheld && /*#__PURE__*/React.createElement(LastWinWrapper, null, /*#__PURE__*/React.createElement(LastWinLabel, null, lastWin.label), /*#__PURE__*/React.createElement(Amount, {
      "data-e2e": "last-win-amount"
    }, lastWin.value))), !isHandheld && /*#__PURE__*/React.createElement(RightWrapper, null, /*#__PURE__*/React.createElement(ClockWrapper, null, /*#__PURE__*/React.createElement(Clock, {
      format: CLOCK_FORMAT
    })), /*#__PURE__*/React.createElement(TimerWrapper, null, /*#__PURE__*/React.createElement(Timer, null))));
  });
};

var valueType = shape({
  currency: string,
  value: oneOfType([number, string]),
  sign: string,
  label: string
});
Footer.propTypes = {
  background: string,
  foreground: string,
  style: object,
  roundId: oneOfType([number, string]),
  balance: valueType,
  totalBet: valueType,
  lastWin: valueType,
  onBalanceClick: func,
  balanceButtonTooltip: oneOfType([func, node]),
  sparse: bool,
  showBalanceSign: bool
};
export default Footer;