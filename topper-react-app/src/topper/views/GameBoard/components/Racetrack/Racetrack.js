import { connect, } from 'react-redux';
import { applySpec, } from 'ramda';

import { Racetrack, } from '../../../../components';
import betActions from '../../../../store/actions/bets';
import {
  idleGameBoardSelector,
  selectedChipSelector,
  chipsSelector,
  currentBetsSelector,
  frenchBetsSelector,
  formatSelector,
  isAmericanRouletteSelector,
} from '../../../../store/selectors';

const mapStateToProps = applySpec({
  bets: currentBetsSelector,
  frenchBets: frenchBetsSelector,
  chips: chipsSelector,
  selectedChip: selectedChipSelector,
  idle: idleGameBoardSelector,
  format: formatSelector,
  american: isAmericanRouletteSelector,
});

// Should be moved in @ezugi/utils
export const isNeighborBet = (index) => index > 10000;
export const isGroupBet = (index) => index >= 1000 && !isNeighborBet(index);

const { neighborBet, frenchBet, } = betActions;

const mapDispatchToProps = {
  onClick: (index, value) => {
    if (isGroupBet(index)) {
      return frenchBet.add({ [index]: { index, value, }, });
    }
    return neighborBet.add({ [index]: { index, value, }, });
  },
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Racetrack);
