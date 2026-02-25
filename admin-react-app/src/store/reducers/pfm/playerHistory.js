import { handleActions } from 'redux-actions';
import playerHistoryActions from '../../actions/pfm/playerHistory';
const {
  playerHistory,
  roundDetails
} = playerHistoryActions;
export default handleActions({
  [playerHistory.success]: (state, {
    payload
  }) => ({ ...state,
    roundDetails: { ...state.roundDetails
    },
    ...payload
  }),
  [roundDetails.success]: (state, {
    payload
  }) => ({ ...state,
    roundDetails: { ...state.roundDetails,
      ...payload
    }
  }),
  [roundDetails.failure]: (state, {
    payload
  }) => ({ ...state,
    roundDetails: { ...state.roundDetails,
      ...payload
    }
  })
}, {});