/* eslint-disable max-len */
import React from 'react';
import {
  string, func, object, bool,
} from 'prop-types';
import { pairBetsLabelClassName, } from '../../style';
import { UI_CONFIG, } from '../../../../uiConfig';

import { BOARD_COLORS, BET_TYPES, } from '../../../../constants';

import BetLabel from '../../components/BetLabel';
import Chip from '../../components/Chip';

const { PAYOUTS, } = UI_CONFIG;

const BankerPair = ({ locales, placeBet, disabledPlayerPairAndBankerPair, ...rest }) => (
  <g id="bet-banker-pair" transform="translate(478, 38)" onClick={() => !disabledPlayerPairAndBankerPair && placeBet(BET_TYPES.BANKER_PAIR)} {...rest}>
    <path
      className="highlight"
      d="M0,0 L62,0 C66.418278,-8.11624501e-16 70,3.581722 70,8 L70,82 C70,86.418278 66.418278,90 62,90 L0,90 L0,0 Z"
      stroke={BOARD_COLORS.BANKER}
      fillOpacity="0.65"
      fill={BOARD_COLORS.BANKER}
      fillRule="nonzero"
    />
    <BetLabel
      fontSize={14}
      transform="translate(0, 6)"
      opacity={0.8}
      width={60}
      height={32}
      className={pairBetsLabelClassName}
      style={{ textAlign: 'right', }}
    >
      {locales.bankerPair}
    </BetLabel>
    <g
      opacity="0.8"
      transform="translate(31, 44)"
      fill="#FFFFFF"
      fontFamily="Helvetica"
      fontSize="14"
      fontWeight="normal"
    >
      <text>
        <tspan x="0.4873047" y="14">
          {PAYOUTS[BET_TYPES.BANKER_PAIR]}
          :1
        </tspan>
      </text>
    </g>
    <g
      opacity="0.2"
      transform="translate(15, 62)"
      fill="#FFFFFF"
      fontFamily="PingFangSC-Regular, PingFang SC"
      fontSize="20"
      fontWeight="normal"
    >
      <text>
        <tspan x="0" y="21">
          莊对
        </tspan>
      </text>
    </g>
    <Chip betType={BET_TYPES.BANKER_PAIR} id="banker-pair-chip" x={20} y={54} />
  </g>
);

BankerPair.propTypes = {
  disabledPlayerPairAndBankerPair: bool,
  label: string,
  placeBet: func,
  locales: object,
};

export default BankerPair;
