import { handleActions } from "redux-actions";
import notificationActions from "../actions/notification";
const { notification } = notificationActions;
export default handleActions(
  {
    [notification.add]: (state, { payload }) => [payload],

    /* eslint-disable-next-line no-unused-vars */
    [notification.remove]: ([first, ...state]) => state,
  },
  []
);
