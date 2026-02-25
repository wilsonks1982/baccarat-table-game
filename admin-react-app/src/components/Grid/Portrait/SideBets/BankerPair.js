/* eslint-disable max-len */
import React from 'react';
import {
  string, func, object, bool,
} from 'prop-types';

import { BOARD_COLORS, BET_TYPES, } from '../../../../constants';

import { pairBetsLabelClassName, } from '../../style';
import BetLabel from '../../components/BetLabel';
import Chip from '../../components/Chip';
import { UI_CONFIG, } from '../../../../uiConfig';

const { PAYOUTS, } = UI_CONFIG;

const BankerPair = ({ locales, placeBet, disabledPlayerPairAndBankerPair, ...rest }) => (
  <g id="bet-banker-pair" onClick={() => !disabledPlayerPairAndBankerPair && placeBet(BET_TYPES.BANKER_PAIR)} {...rest}>
    <path
      className="highlight"
      d="M193.498779,144.101074 L364,144.101074 L364,192.101074 L193.498779,192.101074 C189.080501,192.101074 185.498779,188.519352 185.498779,184.101074 L185.498779,152.101074 C185.498779,147.682796 189.080501,144.101074 193.498779,144.101074 Z"
      stroke={BOARD_COLORS.BANKER}
      fillOpacity="0.65"
      fill={BOARD_COLORS.BANKER}
      fillRule="nonzero"
      transform="translate(274.749390, 168.101074) scale(-1, -1) translate(-274.749390, -168.101074) "
    />
    <BetLabel
      fontSize={12}
      transform="translate(186, 150)"
      opacity={0.8}
      width={170}
      height={32}
      className={pairBetsLabelClassName}
      style={{ textAlign: 'right', }}
    >
      {locales.bankerPair}
    </BetLabel>
    <text opacity="0.8" fontFamily="Roboto-Black, Roboto" fontSize="12" fontWeight="700" fill="#FFF">
      <tspan x="329.560547" y="182.601074">
        {PAYOUTS[BET_TYPES.BANKER_PAIR]}
        :1
      </tspan>
    </text>
    <text opacity="0.2" fontFamily="PingFangSC-Regular, PingFang SC" fontSize="20" fontWeight="normal" fill="#FFF">
      <tspan x="201" y="174.101074">
        莊对
      </tspan>
    </text>
    <Chip betType={BET_TYPES.BANKER_PAIR} id="banker-pair-chip" x={260} y={150} />
  </g>
);

BankerPair.propTypes = {
  disabledPlayerPairAndBankerPair: bool,
  label: string,
  placeBet: func,
  locales: object,
};

export default BankerPair;
