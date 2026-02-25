import { handleActions } from "redux-actions";
import errorActions from "../actions/error";
const { error } = errorActions;
export default handleActions(
  {
    [error.set]: (_, { payload }) => payload,
    [error.clear]: () => null,
  },
  {
    code: 0,
  }
);
