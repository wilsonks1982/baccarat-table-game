import { handleActions } from 'redux-actions';
import actions from '../../actions/pfm/menu';
export default handleActions({
  [actions.menu.set]: (state, {
    payload
  }) => ({ ...state,
    ...payload
  }),
  [actions.menu.toggle]: state => ({ ...state,
    open: !state.open
  })
}, {
  open: false,
  widget: {}
});