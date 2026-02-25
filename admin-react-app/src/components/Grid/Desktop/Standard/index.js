import React from 'react';
import {
  object, bool, func, array,
} from 'prop-types';
import { Container, } from '../../style';

import SideBets from '../SideBets';
import MainBets from './MainBets';

const BetGrid = ({ locales, showStatistics, statisticsData, placeBet, mainBets, sideBets, ...rest }) => (
  <Container data-name="bet-grid" {...rest}>
    <svg width="100%" viewBox="0 0 552 136" version="1.1" xmlns="http://www.w3.org/2000/svg" {...rest.svgProps}>
      <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd" transform="translate(1, 0)">
        <SideBets {...{ sideBets, locales, placeBet, }} />
        <MainBets
          {...{
            mainBets,
            placeBet,
            showStatistics,
            statisticsData,
            locales,
          }}
        />
      </g>
    </svg>
  </Container>
);

BetGrid.propTypes = {
  locales: object,
  showStatistics: bool,
  placeBet: func,
  payouts: object,
  mainBets: array,
  sideBets: array,
  statisticsData: object,
};

export default BetGrid;
