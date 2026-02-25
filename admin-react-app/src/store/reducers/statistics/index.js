import { handleActions, } from 'redux-actions';

import { INITIAL_STATE, } from '../../constants/statistics';
import { statistics, } from '../../actions/statistics';

export default handleActions(
  {
    [statistics.set]: (state, { payload, }) => ({ ...state, ...payload, }),
  },
  INITIAL_STATE
);
