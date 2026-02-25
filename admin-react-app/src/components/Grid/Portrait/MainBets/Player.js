/* eslint-disable max-len */
import React from 'react';
import {
  string, bool, func, object,
} from 'prop-types';
import { applySpec, } from 'ramda';

import { useAppState, } from '../../../../hooks';
import { mainBetsLabelClassName, } from '../../style';

import { PLAYER_HAND, BET_TYPES, BOARD_COLORS, } from '../../../../constants';
import { UI_CONFIG, } from '../../../../uiConfig';
import { cardsSelector, } from '../../../../store/selectors/cards';

import BetLabel from '../../components/BetLabel';
import CardsHand from '../../components/CardsHand';
import Chip from '../../components/Chip';
import Statistics from '../../components/Statistics';

const { PAYOUTS, } = UI_CONFIG;

const Player = ({ locales, showStatistics, statisticsData, placeBet, ...rest }) => {
  const [ { cards: { player, }, }, ] = useAppState(applySpec({
    cards: cardsSelector,
  }));

  const { PlayerAmount, PlayerCount, PlayerPercent, } = statisticsData;

  return (
    <g id="bet-player" {...rest} onClick={() => placeBet(BET_TYPES.PLAYER)}>
      <path
        className="highlight"
        d="M172.257726,35.1318359 C147.916162,39.9255239 129.556706,61.3846396 129.556706,87.1318359 C129.556706,112.879032 147.916162,134.338148 172.257726,139.131836 L8,139.131836 C3.581722,139.131836 2.89627924e-14,135.550114 2.84217094e-14,131.131836 L2.84217094e-14,43.1318359 C2.78806264e-14,38.7135579 3.581722,35.1318359 8,35.1318359 L172.257726,35.1318359 Z"
        stroke={BOARD_COLORS.PLAYER}
        fillOpacity="0.65"
        fill={BOARD_COLORS.PLAYER}
        fillRule="nonzero"
      />
      <text opacity="0.2" fontFamily="PingFangSC-Light, PingFang SC" fontSize="70" fontWeight="300" fill="#FFF">
        <tspan x="54" y="120">
        闲
        </tspan>
      </text>
      <text fontFamily="Roboto-Black, Roboto" fontSize="14" fontWeight="700" fill="#FFF">
        <tspan x="10" y="81.1318359">
          {PAYOUTS[BET_TYPES.PLAYER]}
        :1
        </tspan>
      </text>
      <BetLabel
        transform="translate(10, 45)"
        className={mainBetsLabelClassName}
        height={16}
        width={80}
        style={{
          fontFamily: 'Roboto-Black, Roboto',
          fontSize: 16,
          fontWeight: 700,
          textAlign: 'left',
        }}
      >
        {locales.player}
          &nbsp;&nbsp;&nbsp;
        {player.totalValue}
      </BetLabel>
      <Statistics
        visible={showStatistics}
        className="player portrait"
        progress={PlayerPercent || 0}
        totalAmount={PlayerAmount || 0}
        totalUsers={PlayerCount || 0}
      />
      <Chip betType={BET_TYPES.PLAYER} id="player-chip" x={20} y={45} />
      <CardsHand hand={PLAYER_HAND} x={54} />
    </g>
  );
};

Player.propTypes = {
  label: string,
  showStatistics: bool,
  placeBet: func,
  locales: object,
  statisticsData: object,
};

export default Player;
