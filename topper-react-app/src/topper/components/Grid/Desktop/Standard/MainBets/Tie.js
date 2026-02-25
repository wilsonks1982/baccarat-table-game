/* eslint-disable max-len */
import React from 'react';
import {
  string, bool, func, object,
} from 'prop-types';

import { BOARD_COLORS, BET_TYPES, } from '../../../../../constants';
import { mainBetsLabelClassName, } from '../../../style';
import BetLabel from '../../../components/BetLabel';
import Chip from '../../../components/Chip';
import { UI_CONFIG, } from '../../../../../uiConfig';
import Statistics from '../../../components/Statistics';

const { PAYOUTS, } = UI_CONFIG;

const Tie = ({ locales, showStatistics, statisticsData, placeBet, ...rest }) => {
  const { TieAmount, TieCount, TiePercent, } = statisticsData;

  return (
    <g id="bet-tie" transform="translate(227, 34)" {...rest} onClick={() => placeBet(BET_TYPES.TIE)}>
      <circle
        className="highlight"
        stroke={BOARD_COLORS.TIE}
        strokeWidth="1.21"
        fillOpacity="0.65"
        fill={BOARD_COLORS.TIE}
        fillRule="nonzero"
        cx="48"

        cy="49"
        r="48"
      />
      <g
        opacity="0.2"
        transform="translate(13, 0)"
        fill="#FFF"
        fontFamily="PingFangSC-Thin, PingFang SC"
        fontSize="70"
        fontWeight="300"
      >
        <text>
          <tspan x="0" y="74">
            和
          </tspan>
        </text>
      </g>
      <BetLabel
        height={18}
        width={96}
        style={{ textAlign: 'center', }}
        transform="translate(0, 8)"
        fontSize={16}
        className={mainBetsLabelClassName}
      >
        {locales.tie}
      </BetLabel>
      <g transform="translate(38, 24)" fill="#FFF" fontFamily="Helvetica" fontSize="14" fontWeight="normal">
        <text>
          <tspan x="0.7973633" y="14">
            {PAYOUTS[BET_TYPES.TIE]}
            :1
          </tspan>
        </text>
      </g>
      <Statistics
        visible={showStatistics}
        progress={TiePercent || 0}
        totalUsers={TieCount || 0}
        totalAmount={TieAmount || 0}
        className="tie"
      />
      <Chip id="tie-chip" betType={BET_TYPES.TIE} x={33} y={13} />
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
