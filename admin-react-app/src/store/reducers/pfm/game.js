import { handleActions } from 'redux-actions';
import gameActions from '../../actions/pfm/game';
const {
  selectChip,
  game
} = gameActions;
export default handleActions({
  [game.set]: (state, {
    payload
  }) => ({ ...state,
    ...payload
  }),
  [selectChip.set]: (state, {
    payload
  }) => ({ ...state,
    selectedChip: payload
  }),
  [game.start]: state => ({ ...state,
    started: true
  })
}, {
  selectedChip: {},
  started: false
});