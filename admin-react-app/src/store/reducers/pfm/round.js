import { handleActions } from 'redux-actions';
import roundActions from '../../actions/pfm/round';
const {
  round
} = roundActions;
export default handleActions({
  [round.set]: (state, {
    payload
  }) => ({ ...state,
    ...payload
  })
}, {});