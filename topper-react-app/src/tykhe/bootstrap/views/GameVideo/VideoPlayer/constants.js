export const HIGH_RESOLUTION = 'high';
export const LOW_RESOLUTION = 'low';
export const BITRATE_MAP = {
  [HIGH_RESOLUTION]: 2000,
  [LOW_RESOLUTION]: 1000
};
export const ON_ERROR = 'onError';
export const ON_LOADING = 'onLoading';
export const ON_META_DATA = 'onMetaData';
export const ON_MUTE = 'onMute';
export const ON_PAUSE = 'onPause';
export const ON_PLAY = 'onPlay';
export const ON_READY = 'onReady';
export const ON_START_BUFFERING = 'onStartBuffering';
export const ON_STATS = 'onStats';
export const ON_STOP_BUFFERING = 'onStopBuffering';
export const ON_STREAM_INFO = 'onStreamInfo';
export const ON_STREAM_INFO_UPDATE = 'onStreamInfoUpdate';
export const ON_UNMUTE = 'onUnmute';
export const ON_VOLUME_CHANGE = 'onVolumeChange';
export const ON_WARNING = 'onWarning';
export default {
  HIGH_RESOLUTION,
  LOW_RESOLUTION,
  BITRATE_MAP,
  ON_ERROR,
  ON_LOADING,
  ON_META_DATA,
  ON_MUTE,
  ON_PAUSE,
  ON_PLAY,
  ON_READY,
  ON_START_BUFFERING,
  ON_STATS,
  ON_STOP_BUFFERING,
  ON_STREAM_INFO,
  ON_STREAM_INFO_UPDATE,
  ON_UNMUTE,
  ON_VOLUME_CHANGE,
  ON_WARNING
};
export const SECURE_SOURCE_OPTIONS = {
  adaption: {
    rule: 'deviationOfMean'
  },
  switch: {
    method: 'server',
    pauseOnError: false,
    forcePlay: true,
    fastStart: false,
    timeout: 10
  }
};