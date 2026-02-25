import { handleActions } from 'redux-actions';
import userActions from '../../actions/pfm/user';
const {
  user
} = userActions;
export default handleActions({
  [user.set]: (state, {
    payload
  }) => ({ ...state,
    ...payload
  })
}, {});