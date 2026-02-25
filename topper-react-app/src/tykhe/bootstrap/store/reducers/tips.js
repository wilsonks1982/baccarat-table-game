import { handleActions } from "redux-actions";
import tipsActions from "../actions/tips";
import { TIPS_STATUS } from "../../views/GameWidgets/widgets/Tips/constants";
const { INITIAL, SUCCESS, FAILURE } = TIPS_STATUS;
const { tips } = tipsActions;
const INITIAL_STATE = {
  loading: false,
  status: INITIAL,
  show: false,
};
export default handleActions(
  {
    [tips.toggleSuccess]: (state) => ({
      ...state,
      show: !state.show,
      status: state.show ? INITIAL : state.status,
    }),
    [tips.request]: (state) => ({ ...state, loading: true }),
    [tips.success]: (state) => ({ ...state, status: SUCCESS, loading: false }),
    [tips.failure]: (state) => ({ ...state, status: FAILURE, loading: false }),
    [tips.reset]: (state) => ({ ...state, ...INITIAL_STATE }),
  },
  INITIAL_STATE
);
