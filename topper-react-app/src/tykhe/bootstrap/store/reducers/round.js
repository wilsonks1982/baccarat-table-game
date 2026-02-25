import { handleActions } from "redux-actions";
import roundActions from "../actions/round";
import { PLACE_YOUR_BETS } from "../../../constants/es";

const { round } = roundActions;

const INITIAL_STATE = {
  roundId: 0,
  roundStatus: PLACE_YOUR_BETS,
  canPlaceBets: true,
  roundHistory: {},
  gameResults: {},
};

// export default handleActions(
//   {
//     [roundActions.round.set]: (state, { payload, }) => ({ ...state, ...payload, }),
//   },
//   INITIAL_STATE,
// );

export default handleActions(
  {
    [round.set]: (state, { payload }) => ({ ...state, ...payload }),
  },
  INITIAL_STATE
);
