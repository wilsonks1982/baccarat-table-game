import { handleActions } from "redux-actions";
import bowser from "bowser";
import { ls } from "../../../utils";
import mediaActions from "../actions/media";
import { MEDIA } from "../../constants";
const { volume, sound, autoplaymute } = mediaActions;
const isHandheld = bowser.mobile || bowser.tablet;
const defaultVolume = {
  value: 50,
  muted: false,
};

const getInitialVolume = () => {
  if (isHandheld) return { ...defaultVolume, value: 100 };
  const [err, localStorageVolume] = ls.get(MEDIA.VOLUME);
  return err ? defaultVolume : localStorageVolume;
};

export default handleActions(
  {
    [volume.set]: (state, { payload }) => ({ ...state, volume: payload }),
    [sound.toggle]: (state, { payload }) => ({
      ...state,
      gameSounds: typeof payload === "undefined" ? !state.gameSounds : !payload,
    }),
    [sound.set]: (state, { payload }) => ({ ...state, gameSounds: payload }),
    [autoplaymute.set]: (state, { payload }) => ({
      ...state,
      volume: { ...state.volume, muted: payload },
    }),
  },
  {
    volume: getInitialVolume(),
    gameSounds: true,
  }
);
