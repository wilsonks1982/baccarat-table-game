/* eslint-disable max-len */
import React, { Fragment, } from 'react';
import {
  string, bool, func, object,
} from 'prop-types';

import { useAppState, } from '../../../../../../tykhe/bootstrap';
import { applySpec, } from 'ramda';
import { BANKER_HAND, BOARD_COLORS, BET_TYPES, } from '../../../../../constants';
import BetLabel from '../../../components/BetLabel';
import Chip from '../../../components/Chip';
import CardsHand from '../../../components/CardsHand';
import { mainBetsLabelClassName, } from '../../../style';
import { UI_CONFIG, } from '../../../../../uiConfig';
import { cardsSelector, } from '../../../../../store/selectors/cards';
import Statistics from '../../../components/Statistics';

const { PAYOUTS, } = UI_CONFIG;

const Banker = ({ locales, statisticsData, showStatistics, placeBet, ...rest }) => {
  const [ { cards: { banker, }, }, ] = useAppState(applySpec({
    cards: cardsSelector,
  }));

  const { BankerAmount, BankerCount, BankerPercent, } = statisticsData;

  return (
    <Fragment>
      <g id="bet-banker" transform="translate(284, 31)" {...rest} onClick={() => placeBet(BET_TYPES.BANKER)}>
        <path
          className="highlight"
          d="M0.2989796,-7.10542736e-15 L182,1.77635684e-15 C186.418278,9.64732341e-16 190,3.581722 190,8 L190,96 C190,100.418278 186.418278,104 182,104 L0.2989796,104 C24.6405443,99.206312 43.0000002,77.7471963 43.0000002,52 C43.0000002,26.2528037 24.6405443,4.79368799 0.2989796,-7.10542736e-15 Z"
          stroke={BOARD_COLORS.BANKER}
          fillOpacity="0.65"
          fill={BOARD_COLORS.BANKER}
          fillRule="nonzero"
        />
        <g
          opacity="0.2"
          transform="translate(77.046488, 3)"
          fill="#FFF"
          fontFamily="PingFangSC-Thin, PingFang SC"
          fontSize="70"
          fontWeight="300"
        >
          <text>
            <tspan x="-20" y="80">
              莊
            </tspan>
          </text>
        </g>
        <g
          transform="translate(181, 31)"
          fill="#FFF"
          fontFamily="Helvetica"
          fontSize="14"
          fontWeight="normal"
          textAnchor="end"
        >
          <text>
            <tspan x="0.10195" y="14.6982422">
              {PAYOUTS[BET_TYPES.BANKER]}
              :1
            </tspan>
          </text>
        </g>
        <BetLabel
          transform="translate(50, 12)"
          style={{ textAlign: 'right', }}
          width={130}
          height={16}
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
          className="banker"
        />
        <Chip betType={BET_TYPES.BANKER} id="banker-chip" x={130} y={6} />
      </g>
      <CardsHand hand={BANKER_HAND} x={334} />
    </Fragment>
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
