import { handleActions } from 'redux-actions';
import lobbyActions from '../../actions/pfm/lobby';
const {
  lobby
} = lobbyActions;
export default handleActions({
  [lobby.open]: state => ({ ...state,
    open: true
  }),
  [lobby.close]: state => ({ ...state,
    open: false
  }),
  [lobby.patch]: (state, {
    payload
  }) => ({ ...state,
    ...payload
  })
}, {
  open: false,
  loading: false,
  tables: {}
});