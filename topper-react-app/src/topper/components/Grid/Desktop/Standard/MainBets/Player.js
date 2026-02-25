/* eslint-disable max-len */
import React, { Fragment, } from 'react';
import {
  string, bool, func, object,
} from 'prop-types';
import { applySpec, } from 'ramda';

import { useAppState, } from '../../../../../../tykhe/bootstrap';
import { BOARD_COLORS, PLAYER_HAND, BET_TYPES, } from '../../../../../constants';
import BetLabel from '../../../components/BetLabel';
import Chip from '../../../components/Chip';
import CardsHand from '../../../components/CardsHand';
import { mainBetsLabelClassName, } from '../../../style';
import { UI_CONFIG, } from '../../../../../uiConfig';
import { cardsSelector, } from '../../../../../store/selectors/cards';
import Statistics from '../../../components/Statistics';

const { PAYOUTS, } = UI_CONFIG;

// eslint-disable-next-line react/prop-types
const Player = ({ locales, showStatistics, statisticsData, placeBet, ...rest }) => {
  const [ { cards: { player, }, }, ] = useAppState(applySpec({
    cards: cardsSelector,
  }));

  const { PlayerAmount, PlayerCount, PlayerPercent, } = statisticsData;

  return (
    <Fragment>
      <g id="bet-player" transform="translate(76, 31)" {...rest} onClick={() => placeBet(BET_TYPES.PLAYER)}>
        <path
          className="highlight"
          d="M189.701021,-4.97379915e-14 C165.359456,4.79368799 147,26.2528037 147,52 C147,77.7471963 165.359456,99.206312 189.701021,104 L8,104 C3.581722,104 1.47519377e-14,100.418278 1.42108547e-14,96 L1.42108547e-14,8 C1.36697717e-14,3.581722 3.581722,-3.14958655e-14 8,-3.230749e-14 L189.701021,-4.97379915e-14 Z"
          stroke={BOARD_COLORS.PLAYER}
          fillOpacity="0.65"
          fill={BOARD_COLORS.PLAYER}
          fillRule="nonzero"
        />
        <g
          opacity="0.2"
          transform="translate(42, 3)"
          fill="#FFF"
          fontFamily="PingFangSC-Thin, PingFang SC"
          fontSize="70"
          fontWeight="300"
        >
          <text>
            <tspan x="20" y="80">
              闲
            </tspan>
          </text>
        </g>
        <g transform="translate(10, 32)" fill="#FFF" fontFamily="Helvetica" fontSize="14" fontWeight="normal">
          <text>
            <tspan x="0" y="14">
              {PAYOUTS[BET_TYPES.PLAYER]}
              :1
            </tspan>
          </text>
        </g>
        <BetLabel transform="translate(10, 12)" width={130} height={16} className={mainBetsLabelClassName}>
          {locales.player}
          &nbsp;&nbsp;&nbsp;
          {player.totalValue}
        </BetLabel>
        <Statistics
          visible={showStatistics}
          className="player"
          progress={PlayerPercent || 0}
          totalAmount={PlayerAmount || 0}
          totalUsers={PlayerCount || 0}
        />
        <Chip id="player-chip" betType={BET_TYPES.PLAYER} x={25} y={6} />
      </g>
      <CardsHand hand={PLAYER_HAND} x={142} />
    </Fragment>
  );
};

Player.propTypes = {
  label: string,
  showStatistics: bool,
  placeBet: func,
  locales: object,
};

export default Player;
