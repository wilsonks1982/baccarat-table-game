import { createActions } from 'redux-actions';
import { identity, applySpec, always } from 'ramda';
import { LAST_BETS, GAME_RESULT } from '../../../constants/es';

var getSoundName = function getSoundName({roundStatus, winAmount }) {
  switch (true) {
    case roundStatus === LAST_BETS:
      return 'last_bets';

    case roundStatus === GAME_RESULT && winAmount > 0:
      return 'win';

    default:
      return null;
  }
};

export default createActions({
  ROUND: {
    SUCCESS: null,
    FAILURE: null,
    SET: [identity, applySpec({
      spriteName: always('base_sprite'),
      soundName: getSoundName
    })]
  }
});