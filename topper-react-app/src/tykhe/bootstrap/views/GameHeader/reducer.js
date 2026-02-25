import { TOGGLE_OPEN, SET_FULLSCREEN, SET_VOLUME_ANIMATION } from "./actions";
export const INITIAL_STATE = {
  isOpen: false,
  showFullscreenTip: true,
  showVolumeAnimation: true,
};
export const headerReducer = (state, action) => {
  switch (action.type) {
    case TOGGLE_OPEN:
      return { ...state, isOpen: !state.isOpen };

    case SET_FULLSCREEN:
      return { ...state, showFullscreenTip: action.payload };

    case SET_VOLUME_ANIMATION:
      return { ...state, showVolumeAnimation: action.payload };

    default:
      return state;
  }
};
