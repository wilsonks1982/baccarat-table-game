import { handleActions, } from 'redux-actions';

import { statistics, } from  '../actions/statistics';

export default handleActions(
  {
    [statistics.set]: (state, { payload, }) => ({
      ...state,
      ...payload,
    }),
  },
  { poolData: {}, }
);


