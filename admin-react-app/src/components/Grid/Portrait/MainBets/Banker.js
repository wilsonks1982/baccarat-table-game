/* eslint-disable max-len */
import React from 'react';
import {
  string, bool, func, object,
} from 'prop-types';
import { applySpec, } from 'ramda';
import { cx, } from '@emotion/css';

import { useAppState, } from '../../../../hooks';
import { mainBetsLabelClassName, } from '../../style';

import { BANKER_HAND, BET_TYPES, BOARD_COLORS, } from '../../../../constants';
import { UI_CONFIG, } from '../../../../uiConfig';
import { cardsSelector, } from '../../../../store/selectors/cards';

import BetLabel from '../../components/BetLabel';
import Chip from '../../components/Chip';
import CardsHand from '../../components/CardsHand';
import Statistics from '../../components/Statistics';

const { PAYOUTS, } = UI_CONFIG;

const Banker = ({ locales, showStatistics, statisticsData, placeBet, ...rest }) => {
  const [ { cards: { banker, }, }, ] = useAppState(applySpec({
    cards: cardsSelector,
  }));

  const { BankerAmount, BankerCount, BankerPercent, } = statisticsData;
  const isSuperSix = UI_CONFIG.isSuperSix();

  return (
    <g id="bet-banker" {...rest} onClick={() => placeBet(BET_TYPES.BANKER)}>
      <path
        className="highlight"
        d="M192.855685,35.1318359 L356.5,35.1318359 C360.918278,35.1318359 364.5,38.7135579 364.5,43.1318359 L364.5,131.131836 C364.5,135.550114 360.918278,139.131836 356.5,139.131836 L192.855685,139.131836 C217.19725,134.338148 235.556706,112.879032 235.556706,87.1318359 C235.556706,61.3846396 217.19725,39.9255239 192.855685,35.1318359 Z"
        stroke={BOARD_COLORS.BANKER}
        fillOpacity="0.65"
        fill={BOARD_COLORS.BANKER}
        fillRule="nonzero"
      />
      <text opacity="0.2" fontFamily="PingFangSC-Light, PingFang SC" fontSize="70" fontWeight="300" fill="#fff">
        <tspan x="240" y="120">
            莊
        </tspan>
      </text>
      <text fontFamily="Roboto-Black, Roboto" fontSize="14" fontWeight="700" fill="#fff" textAnchor="end">
        <tspan x="354" y="80.8300781">
          {PAYOUTS[BET_TYPES.BANKER]}
            :1
        </tspan>
      </text>
      <BetLabel
        transform="translate(270, 45)"
        width={85}
        height={16}
        style={{
          textAlign: 'right',
          fontWeight: 700,
          fontSize: 16,
          fontFamily: 'Roboto-Black, Roboto',
        }}
        className={mainBetsLabelClassName}
      >
        {banker.totalValue}
        &nbsp;&nbsp;&nbsp;
        {locales.banker}
      </BetLabel>
      <Statistics
        visible={showStatistics}
        progress={BankerPercent || 0}
        totalUsers={BankerCount || 0}
        totalAmount={BankerAmount || 0}
        className={cx('banker', 'portrait', isSuperSix && 'superSix')}
      />
      <Chip betType={BET_TYPES.BANKER} id="banker-chip" x={310} y={45} />
      <CardsHand hand={BANKER_HAND} x={238} />
    </g>
  );
};

Banker.propTypes = {
  label: string,
  showStatistics: bool,
  placeBet: func,
  locales: object,
  statisticsData: object,
};

export default Banker;
