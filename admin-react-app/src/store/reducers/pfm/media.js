import { handleActions } from 'redux-actions';
import bowser from 'bowser';
import { ls } from '../../../utils';
import mediaActions from '../../actions/pfm/media';
import { MEDIA } from '../../../constants';
const {
  volume,
  sound,
  autoplaymute,
  music
} = mediaActions;
const isHandheld = bowser.mobile || bowser.tablet;
const defaultVolume = {
  value: 50,
  muted: false
};

const getInitialVolume = () => {
  if (isHandheld) return { ...defaultVolume,
    value: 100
  };
  const [err, localStorageVolume] = ls.get(MEDIA.VOLUME);
  return err ? defaultVolume : localStorageVolume;
};

export default handleActions({
  [volume.set]: (state, {
    payload
  }) => ({ ...state,
    volume: payload
  }),
  [sound.toggle]: state => ({ ...state,
    gameSounds: !state.gameSounds
  }),
  [sound.set]: (state, {
    payload
  }) => ({ ...state,
    gameSounds: payload
  }),
  [music.toggle]: state => ({ ...state,
    backgroundMusic: !state.backgroundMusic
  }),
  [music.set]: (state, {
    payload
  }) => ({ ...state,
    backgroundMusic: payload
  }),
  [autoplaymute.set]: (state, {
    payload
  }) => ({ ...state,
    volume: { ...state.volume,
      muted: payload
    }
  })
}, {
  volume: getInitialVolume(),
  gameSounds: true
});