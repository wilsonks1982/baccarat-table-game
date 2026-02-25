import React, { useContext, useState, useCallback, } from 'react';
import { connect, } from 'react-redux';
import { cx, } from '@emotion/css';
import { applySpec, } from 'ramda';
import { func, object, bool, } from 'prop-types';

import { Icon, } from '../../../../../tykhe/primitives';

import moreIcon from '../../../../assets/icons/more.svg';
import closeIcon from '../../../../assets/icons/close.svg';

import betActions from '../../../../store/actions/bets';
import {
  selectedChipSelector,
  canBetOnStatisticsSelector,
} from '../../../../store/selectors';

import {
  BET_SOURCE_STATISTICS,
  LAST_NUMBERS_LABEL,
  STATS_WHEEL_LABEL,
} from '../../../../store/constants/analytics';

import {
  StatsTable,
  StatsWheel,
  LastSpins,
  PreviousSpinsStack,
} from '../../../../components';
import { SectionContext, } from '../../sections/Right/Right';
import {
  Container,
  RoundsContainer,
  StatsContainer,
  LastSpinsContainer,
  statsTable,
  statsTableExpanded,
  statsWheel,
  statsWheelExpanded,
  toggleRoundsIconClassName,
  lastSpinsExpandedClassName,
} from './style';

const Statistics = ({ placeBet, selectedChip, canBet, }) => {
  const onPlaceBet = useCallback(
    (index, label) => placeBet(index, selectedChip.value, label),
    [ selectedChip.value, placeBet, ]
  );
  const { expanded, toggle, } = useContext(SectionContext);
  const [ showLastSpins, setShowLastSpins, ] = useState(false);

  return (
    <Container data-name="statistics-container">
      <RoundsContainer data-name="rounds-container">
        <PreviousSpinsStack
          count={10}
          onCellClick={(index) => onPlaceBet(index, LAST_NUMBERS_LABEL)}
        />
        <Icon
          svg={showLastSpins && expanded ? closeIcon : moreIcon}
          onClick={() => {
            setShowLastSpins(!showLastSpins);
            toggle();
          }}
          disabled={true}
          className={toggleRoundsIconClassName}
          {...(showLastSpins && expanded && { size: 20, })}
        />
      </RoundsContainer>
      <LastSpinsContainer
        className={cx({
          [lastSpinsExpandedClassName]: showLastSpins && expanded,
        })}
      >
        {showLastSpins && (
          <LastSpins
            onCellClick={(index) => onPlaceBet(index, LAST_NUMBERS_LABEL)}
          />
        )}
      </LastSpinsContainer>
      <StatsContainer data-name="stats-container">
        {expanded && (
          <StatsWheel
            idle={true}
            className={cx(statsWheel, { [statsWheelExpanded]: expanded, })}
            onSectionClick={(index) => onPlaceBet(index, STATS_WHEEL_LABEL)}
          />
        )}
        <StatsTable
          canBet={canBet}
          onClick={onPlaceBet}
          className={cx(statsTable, { [statsTableExpanded]: expanded, })}
        />
      </StatsContainer>
    </Container>
  );
};

Statistics.propTypes = {
  placeBet: func,
  selectedChip: object,
  canBet: bool,
};

Statistics.defaultProps = {
  placeBet: () => {},
};

const mapStateToProps = applySpec({
  selectedChip: selectedChipSelector,
  canBet: canBetOnStatisticsSelector,
});

const { simpleBet, } = betActions;
const mapDispatchToProps = {
  placeBet: (index, value, label) => simpleBet.add({
    [index]: { index, value, source: BET_SOURCE_STATISTICS, label, },
  }),
};

export default connect(mapStateToProps, mapDispatchToProps)(Statistics);
