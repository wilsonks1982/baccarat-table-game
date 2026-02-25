/* eslint-disable max-len */
import React from 'react';
import {
  string, bool, func, object,
} from 'prop-types';

import { mainBetsLabelClassName, } from '../../style';
import { BET_TYPES, BOARD_COLORS, } from '../../../../constants';
import { UI_CONFIG, } from '../../../../uiConfig';

import BetLabel from '../../components/BetLabel';
import Chip from '../../components/Chip';
import Statistics from '../../components/Statistics';

const { PAYOUTS, } = UI_CONFIG;
const isCricketWar = UI_CONFIG.isCricketWar();

const Tie = ({
  locales,
  showStatistics,
  statisticsData,
  placeBet,
  ...rest
}) => {
  // center payout with TIE label when the payout is higher than one digit
  const tiePayout = PAYOUTS[BET_TYPES.TIE];
  const tieHorizontalPosition = tiePayout < 10 ? 173.354069 : 169;
  const { TieAmount, TieCount, TiePercent, } = statisticsData;
  return (
    <g id="bet-tie" {...rest} onClick={() => placeBet(BET_TYPES.TIE)}>
      <circle
        className="highlight"
        stroke={BOARD_COLORS.TIE}
        strokeWidth="1.21"
        fillOpacity="0.65"
        fill={BOARD_COLORS.TIE}
        fillRule="nonzero"
        cx="182.556706"
        cy="87.1318359"
        r="48"
      />
      {!isCricketWar && (
        <text
          opacity="0.2"
          fontFamily="PingFangSC-Light, PingFang SC"
          fontSize="70"
          fontWeight="300"
          fill="#FFF"
        >
          <tspan x="147.556706" y="112.131836">
            和
          </tspan>
        </text>
      )}
      <BetLabel
        x={134}
        y={76}
        style={{
          textAlign: 'center',
          fontSize: 16,
          fontFamily: 'Roboto-Black, Roboto',
        }}
        transform="translate(0, -26)"
        width={95}
        height={16}
        fontWeight={700}
        className={mainBetsLabelClassName}
      >
        {locales.tie}
      </BetLabel>
      <text
        transform="translate(0, -26)"
        fontFamily="Roboto-Black, Roboto"
        fontSize="14"
        fontWeight="700"
        fill="#FFF"
      >
        <tspan x={tieHorizontalPosition} y="106.131836">
          {PAYOUTS[BET_TYPES.TIE]}
          :1
        </tspan>
      </text>
      <Statistics
        visible={showStatistics}
        progress={TiePercent || 0}
        totalUsers={TieCount || 0}
        totalAmount={TieAmount || 0}
        className="tie portrait"
      />
      <Chip betType={BET_TYPES.TIE} id="tie-chip" x={167} y={50} />
    </g>
  );
};
Tie.propTypes = {
  label: string,
  showStatistics: bool,
  placeBet: func,
  locales: object,
  statisticsData: object,
};

export default Tie;
