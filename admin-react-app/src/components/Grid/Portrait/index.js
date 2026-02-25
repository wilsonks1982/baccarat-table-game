/* eslint-disable max-len */
import React from 'react';
import {
  object, bool, func, array,
} from 'prop-types';

import SideBets from './SideBets';
import MainBets from './MainBets';
import { Container, } from '../style';

const BetGrid = ({ mainBets, sideBets, locales, showStatistics, statisticsData, placeBet, ...rest }) => {
  console.log(`Bet Grid Mounted mainBets ${mainBets}`)
  console.log(`Bet Grid Mounted SideBets ${sideBets}`)
  return (
    <Container data-name="bet-grid" {...rest}>
      <svg width="100%" viewBox="0 0 365 193" version="1.1" xmlns="http://www.w3.org/2000/svg" {...rest.svgProps}>
        <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
          <SideBets {...{ sideBets, locales, placeBet, }} />
          <MainBets {...{ mainBets, locales, placeBet, showStatistics, statisticsData, }} />
        </g>
      </svg>
    </Container>
  )
};

BetGrid.propTypes = {
  locales: object,
  showStatistics: bool,
  placeBet: func,
  mainBets: array,
  sideBets: array,
  statisticsData: object,
};

export default BetGrid;
