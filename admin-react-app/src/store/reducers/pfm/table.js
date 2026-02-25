import { handleActions } from 'redux-actions';
import tableActions from '../actions/table';
const {
  table
} = tableActions;
export default handleActions({
  [table.set]: (state, {
    payload
  }) => ({ ...state,
    ...payload
  })
}, {});