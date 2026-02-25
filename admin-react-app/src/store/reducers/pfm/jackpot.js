import { handleActions } from 'redux-actions';
import jackpotActions from '../../actions/pfm/jackpot';
const {
  jackpot
} = jackpotActions;
const INITIAL_STATE = {
  frequency: null,
  tickerValue: 0,
  betValue: null
};
export default handleActions({
  [jackpot.set]: (state, {
    payload
  }) => ({ ...state,
    ...payload
  })
}, INITIAL_STATE);