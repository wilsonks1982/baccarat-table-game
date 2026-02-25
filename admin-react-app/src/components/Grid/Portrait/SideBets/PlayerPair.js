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
  <g id="bet-player-pair" onClick={() => !disabledPlayerPairAndBankerPair && placeBet(BET_TYPES.PLAYER_PAIR)} {...rest}>
    <path
      className="highlight"
      d="M8,144.101074 L179.516724,144.101074 L179.516724,192.101074 L8,192.101074 C3.581722,192.101074 5.41083001e-16,188.519352 0,184.101074 L0,152.101074 C-5.41083001e-16,147.682796 3.581722,144.101074 8,144.101074 Z"
      stroke={BOARD_COLORS.PLAYER}
      fillOpacity="0.65"
      fill={BOARD_COLORS.PLAYER}
      fillRule="nonzero"
    />
    <BetLabel
      fontSize={12}
      transform="translate(10, 150)"
      opacity={0.8}
      width={170}
      height={32}
      className={pairBetsLabelClassName}
      style={{ textAlign: 'left', }}
    >
      {locales.playerPair}
    </BetLabel>
    <text opacity="0.8" fontFamily="Roboto-Black, Roboto" fontSize="12" fontWeight="700" fill="#FFFFFF">
      <tspan x="11" y="182.6">
        {PAYOUTS[BET_TYPES.PLAYER_PAIR]}
        :1
      </tspan>
    </text>
    <text opacity="0.2" fontFamily="PingFangSC-Regular, PingFang SC" fontSize="20" fontWeight="normal" fill="#FFFFFF">
      <tspan x="123" y="174">
        闲对
      </tspan>
    </text>
    <Chip betType={BET_TYPES.PLAYER_PAIR} id="player-pair-chip" x={71} y={150} />
  </g>
);

PlayerPair.propTypes = {
  disabledPlayerPairAndBankerPair: bool,
  label: string,
  placeBet: func,
  locales: object,
};

export default PlayerPair;
