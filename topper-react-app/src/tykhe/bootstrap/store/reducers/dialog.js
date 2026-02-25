import { handleActions } from "redux-actions";
import dialogActions from "../actions/dialog";
const { dialog } = dialogActions;
export default handleActions(
  {
    [dialog.add]: (state, { payload }) => payload,
    [dialog.remove]: () => null,
  },
  null
);
