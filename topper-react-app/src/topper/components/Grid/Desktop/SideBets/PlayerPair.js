/* eslint-disable max-len */
import React from 'react';
import {
  string, func, object, bool,
} from 'prop-types';
import { pairBetsLabelClassName, } from '../../style';

import { BOARD_COLORS, BET_TYPES, } from '../../../../constants';

import BetLabel from '../../components/BetLabel';
import Chip from '../../components/Chip';
import { UI_CONFIG, } from '../../../../uiConfig';

const { PAYOUTS, } = UI_CONFIG;

const PlayerPair = ({ locales, placeBet, disabledPlayerPairAndBankerPair, ...rest }) => (
  <g id="bet-player-pair" transform="translate(2, 38)" onClick={() => !disabledPlayerPairAndBankerPair && placeBet(BET_TYPES.PLAYER_PAIR)} {...rest}>
    <path
      className="highlight"
      d="M8,0 L70,0 L70,90 L8,90 C3.581722,90 5.41083001e-16,86.418278 0,82 L0,8 C-5.41083001e-16,3.581722 3.581722,8.11624501e-16 8,0 Z"
      stroke={BOARD_COLORS.PLAYER}
      fillOpacity="0.65"
      fill={BOARD_COLORS.PLAYER}
      fillRule="nonzero"
    />
    <BetLabel
      opacity={0.8}
      fontSize={14}
      transform="translate(10, 7)"
      width={60}
      height={32}
      className={pairBetsLabelClassName}
    >
      {locales.playerPair}
    </BetLabel>
    <g
      opacity="0.8"
      transform="translate(10, 45)"
      fill="#FFFFFF"
      fontFamily="Helvetica"
      fontSize="14"
      fontWeight="normal"
    >
      <text>
        <tspan x="0" y="14">
          {PAYOUTS[BET_TYPES.PLAYER_PAIR]}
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
          闲对
        </tspan>
      </text>
    </g>
    <Chip betType={BET_TYPES.PLAYER_PAIR} id="player-pair-chip" x={21} y={54} />
  </g>
);

PlayerPair.propTypes = {
  disabledPlayerPairAndBankerPair: bool,
  label: string,
  placeBet: func,
  locales: object,
};

export default PlayerPair;
