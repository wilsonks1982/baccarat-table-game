import { handleActions } from 'redux-actions';
import uiActions from '../../actions/pfm/ui';
const {
  ui,
  progressBar,
  myBets
} = uiActions;
export default handleActions({
  [ui.set]: (state, {
    payload
  }) => ({ ...state,
    ...payload
  }),
  [progressBar.set]: (state, {
    payload
  }) => ({ ...state,
    progressBar: { ...state.progressBar,
      ...payload
    }
  }),
  [progressBar.reset]: state => ({ ...state,
    progressBar: {}
  }),
  [myBets.highlight]: (state, {
    payload: highlighted = true
  }) => ({ ...state,
    myBets: { ...state.myBets,
      highlighted
    }
  })
}, {});