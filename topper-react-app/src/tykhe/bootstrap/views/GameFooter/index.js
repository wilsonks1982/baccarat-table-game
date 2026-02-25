function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

import React, { useMemo } from 'react';
import { connect } from 'react-redux';
import { string, number, oneOfType, func, object, bool } from 'prop-types';
import { Footer } from '../../../components';
import { getSymbolByCurrencyCode, isPopup } from '../../../utils';
import { NAVIGATION_METHODS } from '../../../constants/es';
import { applySpec } from 'ramda';
import { cx } from '@emotion/css';
import { useIntl, useAmount } from '../../hooks';
import { userBalanceSelector, userCurrencySelector, roundIdSelector, totalBetSelector, lastWinSelector, widgetsSelector, cashierSelector } from '../../store/selectors';
import { jackpotPlacedSelector, jackpotBetValueSelector } from '../../store/selectors/jackpot';
import menuActions from '../../store/actions/menu';
import { CASHIER_SOURCE } from '../../store/constants/analytics';
import { gameFooterClassName } from './style';
import config from '../../config';

const trimDecimals = (n, decimalPoints = 2) => +n - Math.floor(n) ? +n.toFixed(decimalPoints) : n;

const amountToDisplay = (currencyCode, valueParam, labelParam) => ({
  sign: getSymbolByCurrencyCode(currencyCode),
  value: valueParam,
  currency: currencyCode,
  label: labelParam
});

const allowedCashierNavMethods = [NAVIGATION_METHODS.POPUP, NAVIGATION_METHODS.TAB];

const buildJackpotTotalBet = ({
  totalBet,
  jackpotBetValue
}) => ({
  jackpotTotal: trimDecimals(totalBet - jackpotBetValue),
  jackpotValue: trimDecimals(jackpotBetValue)
});

const GameFooter = ({
  balance,
  currency,
  roundId,
  totalBet,
  lastWin,
  requestCashier,
  widgets,
  cashierConfig,
  jackpotPlaced,
  jackpotBetValue,
  ...props
}) => {
  var _config$props, _config$props$GameFoo;

  const {
    balanceLabel,
    totalBetLabel,
    lastWinLabel,
    cashierLabel
  } = useIntl({
    keys: {
      balanceLabel: 'general.balance',
      totalBetLabel: 'general.total_bet',
      lastWinLabel: 'general.last_win',
      cashierLabel: 'general.cashier'
    }
  });
  const showJackpot = jackpotPlaced && totalBet > 0;

  const _totalBet = showJackpot ? totalBet + jackpotBetValue : totalBet;

  const totalBetJackpot = showJackpot ? buildJackpotTotalBet({
    totalBet: _totalBet,
    jackpotBetValue
  }) : {};
  const {
    balanceAmount,
    totalBetAmount,
    lastWinAmount
  } = useAmount({
    values: {
      balanceAmount: {
        value: balance,
        type: 'bet'
      },
      totalBetAmount: {
        value: _totalBet,
        type: 'bet'
      },
      lastWinAmount: {
        value: lastWin,
        type: 'bet'
      }
    }
  });
  const balanceDisplay = useMemo(() => amountToDisplay(currency, balanceAmount, balanceLabel), [currency, balanceAmount, balanceLabel]);
  const lastWinDisplay = useMemo(() => amountToDisplay(currency, lastWinAmount, lastWinLabel), [currency, lastWinAmount, lastWinLabel]);
  return /*#__PURE__*/React.createElement(Footer, _extends({
    roundId,
    balance: balanceDisplay,
    totalBet: { ...amountToDisplay(currency, totalBetAmount, totalBetLabel),
      ...totalBetJackpot
    },
    lastWin: lastWinDisplay
  }, props, {
    className: cx(gameFooterClassName, (_config$props = config.props) === null || _config$props === void 0 ? void 0 : (_config$props$GameFoo = _config$props.GameFooter) === null || _config$props$GameFoo === void 0 ? void 0 : _config$props$GameFoo.className)
  }, widgets.cashier && !(isPopup() && !allowedCashierNavMethods.includes(cashierConfig.cashierMethod)) && {
    onBalanceClick: () => requestCashier({
      source: CASHIER_SOURCE.GAME_FOOTER
    }),
    balanceButtonTooltip: cashierLabel
  }));
};

const {
  cashier
} = menuActions;
const mapStateToProps = applySpec({
  balance: userBalanceSelector,
  currency: userCurrencySelector,
  totalBet: totalBetSelector,
  lastWin: lastWinSelector,
  roundId: roundIdSelector,
  widgets: widgetsSelector,
  cashierConfig: cashierSelector,
  jackpotPlaced: jackpotPlacedSelector,
  jackpotBetValue: jackpotBetValueSelector
});
const mapDispatchToProps = {
  requestCashier: cashier.request
};
GameFooter.propTypes = {
  background: string,
  foreground: string,
  currency: string,
  balance: oneOfType([number, string]),
  roundId: oneOfType([number, string]),
  totalBet: number,
  lastWin: number,
  widgets: object,
  cashierConfig: object,
  requestCashier: func,
  jackpotPlaced: bool,
  jackpotBetValue: number
};
GameFooter.defaultProps = {
  cashierConfig: {}
};
export default connect(mapStateToProps, mapDispatchToProps)(GameFooter);