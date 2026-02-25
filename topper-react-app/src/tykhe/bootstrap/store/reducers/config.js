import { handleActions } from "redux-actions";
import { mergeDeepRight } from "ramda";
import actions from "../actions/config";

export default handleActions(
  {
    [actions.authParams.set]: (state, { payload }) => ({
      ...state,
      authParams: payload,
    }),
    [actions.definitions.set]: (state, { payload }) => ({
      ...state,
      definitions: payload,
    }),
    [actions.preloader.set]: (state, { payload }) => ({
      ...state,
      preloader: payload,
    }),
    [actions.skin.set]: (state, { payload }) => ({ 
      ...state, 
      skin: payload 
    }),
    [actions.format.set]: (state, { payload }) => ({
      ...state,
      format: payload,
    }),
    [actions.errorCode.set]: (state, { payload }) => ({
      ...state,
      errorCode: payload,
    }),
    [actions.config.set]: (state, { payload }) => ({ 
      ...state, ...payload 
    }),
    [actions.config.update]: (state, { payload }) =>
      mergeDeepRight(state, payload),
  },
  {}
);
