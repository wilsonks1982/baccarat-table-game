
import { cx, } from '@emotion/css';
import { bool, number, } from 'prop-types';
import React, { useMemo, } from 'react';

import { currencySelector, } from '../../../../../tykhe/bootstrap/store/selectors';
import { useAppState, } from '../../../../../tykhe/bootstrap';
import { getSymbolByCurrencyCode, } from '../../../../../tykhe/utils';

import {
  applySpec, prop, split, toLower,
} from 'ramda';
import { statisticsConfigSelector, } from '../../../../store/selectors/config';
import { showStatisticsClassName, statisticsClassName, } from './style';
import {
  StatisticsAmount, StatisticsContainer, StatisticsPercent, StatisticsUsers,
} from './components';

import { BANKER, PLAYER, TIE, } from '../../../../constants';

const trimDecimals = (n, decimalPoints = 2) => (+n - Math.floor(n) ? +n.toFixed(decimalPoints) : n);

const Statistics = ({ visible, progress = 0, totalUsers = 0, totalAmount = 0, className, ...props }) => {
  const [ { currency, statisticsConfigData: { statisticsConfig, }, }, ] = useAppState(applySpec({
    currency: currencySelector,
    statisticsConfigData: statisticsConfigSelector,
  }));

  const {
    showUsers, showAmount, showPercent,
    playerOrder, tieOrder, bankerOrder,
    playerShow = {}, tieShow = {}, bankerShow = {},
  } = statisticsConfig;

  const order = {
    [toLower(PLAYER)]: playerOrder,
    [toLower(BANKER)]: bankerOrder,
    [toLower(TIE)]: tieOrder,
  };

  const showPerBet = {
    [toLower(PLAYER)]: playerShow,
    [toLower(BANKER)]: bankerShow,
    [toLower(TIE)]: tieShow,
  };

  const firstClass = prop(0, split(' ', className));

  const { percent: percentOrder, users: usersOrder, amount: amountOrder, } = order[firstClass];
  const { percent: showPercentPerBet, users: showUsersPerBet, amount: showAmountPerBet, } = showPerBet[firstClass];

  const symbol = useMemo(() => getSymbolByCurrencyCode(currency), [ currency, ]);
  const formattedAmount = useMemo(() => trimDecimals(totalAmount), [ totalAmount, ]);
  const percentVisible = useMemo(() => (typeof showPercentPerBet === 'boolean' ? showPercentPerBet : showPercent),
    [ showPercentPerBet, showPercent, ]);
  const usersVisible = useMemo(() => (typeof showUsersPerBet === 'boolean' ? showUsersPerBet : showUsers),
    [ showUsersPerBet, showUsers, ]);
  const amountVisible = useMemo(() => (typeof showAmountPerBet === 'boolean' ? showAmountPerBet : showAmount),
    [ showAmountPerBet, showAmount, ]);

  return (
    <g id="statistics" className={cx(statisticsClassName, { [showStatisticsClassName]: visible, })} {...props}>
      <StatisticsContainer className={className} order={order[className]}>
        <StatisticsPercent visible={percentVisible} progress={progress} index={percentOrder} name={firstClass} />
        <StatisticsUsers visible={usersVisible} totalUsers={totalUsers} index={usersOrder} name={firstClass} />
        <StatisticsAmount
          visible={amountVisible}
          totalAmount={formattedAmount}
          symbol={symbol}
          index={amountOrder}
          name={firstClass}
        />
      </StatisticsContainer>
    </g>
  );
};

Statistics.propTypes = {
  visible: bool,
  progress: number,
  totalAmount: number,
  totalUsers: number,
};

export default Statistics;
