import { handleActions } from "redux-actions";
import videoActions from "../actions/video";
const { video } = videoActions;
export default handleActions(
  {
    [video.set]: (state, { payload }) => ({ ...state, ...payload }),
    [video.selectAngle]: (state, { payload: angle }) => ({ ...state, angle }),
    [video.ready]: (state) => ({
      ...state,
      ready: true,
      destroyed: false,
      reconnect: 0,
    }),
    [video.play]: (state) => ({
      ...state,
      error: null,
      warning: null,
      loading: false,
      pause: null,
      reconnect: 0,
    }),
    [video.pause]: (state, { payload: { VideoPlayer, ...payload } = {} }) => ({
      ...state,
      loading: false,
      pause: payload,
    }),
    [video.destroy]: (state) => ({
      ...state,
      destroyed: true,
      ready: false,
      reconnect: 1,
    }),
    [video.reconnect]: (state) => ({
      ...state,
      reconnect: state.reconnect + 1,
    }),
    [video.disconnect]: (state) => ({ ...state, reconnect: 0 }),
  }, // selectedStreamQuality needs a default value of null in order to trigger ABR
  {
    reconnect: 0,
    angle: "front",
    selectedStreamQuality: null,
  }
);
