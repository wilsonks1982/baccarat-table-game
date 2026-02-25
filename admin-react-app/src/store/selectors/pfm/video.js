import { createSelector } from 'reselect';
import bowser from 'bowser';
import { propOr, prop, isNil, pathOr } from 'ramda';
export const videoSelector = propOr({}, 'video');
const isHandheld = bowser.mobile || bowser.tablet;
export const videoCDNListSelector = createSelector(videoSelector, propOr({}, 'cdnList'));
export const videoCurrentAngleSelector = createSelector(videoSelector, prop('angle'));
export const selectedStreamQualitySelector = createSelector(videoSelector, prop('selectedStreamQuality'));
export const videoStreamsEntriesSelector = createSelector(videoCDNListSelector, videoCurrentAngleSelector, (cdnList, angle) => {
  const streams = cdnList[angle];
  return streams.map((stream, index) => {
    const {
      defaultPlatform,
      bitrate,
      label,
      url: streamname,
      location: url,
      token = {
        value: '',
        options: {}
      },
      rendition
    } = stream;
    return {
      key: index,
      index,

      /*
          Nano does some kind of reflection on the object and will fail
          to play the stream if there are null values, so we default it to an empty string
         */
      defaultPlatform: isNil(defaultPlatform) ? '' : defaultPlatform,
      rendition: isNil(rendition) ? 'unknown' : rendition,
      label: label || `stream ${index}`,
      info: {
        bitrate: bitrate 
      },
      h5live: {
        rtmp: {
          url,
          streamname
        },
        server: {
          websocket: 'wss://bintu-h5live-secure.nanocosmos.de:443/h5live/authstream/stream.mp4',
          hls: 'https://bintu-h5live-secure.nanocosmos.de:443/h5live/authhttp/playlist.m3u8',
          progressive: 'https://bintu-h5live-secure.nanocosmos.de:443/h5live/authhttp/stream.mp4'
        },
        token: token.value,
        security: {
          expires: '',
          tag: '',
          options: token.options,
          token: token.value
        }
      },
      bintu: {}
    }; // Sort descending by bitrate and reassign indexes to match index 0 - highest bitrate
  }).sort((a, b) => b.bitrate - a.bitrate).map((entry, index) => ({ ...entry,
    index,
    key: index,
    label: entry.label || `stream ${index}`
  }));
});
export const videoStreamsStartIndexSelector = createSelector(videoStreamsEntriesSelector, entries => {
  const {
    index
  } = entries.find(_entry => _entry.defaultPlatform === (isHandheld ? 'mobile' : 'desktop')) || {
    index: 0
  };
  return index;
});
export const videoSelectedStreamSelector = createSelector(videoStreamsEntriesSelector, videoStreamsStartIndexSelector, (streams, index) => pathOr({}, [index], streams));
export const videoIsSecureSelector = createSelector(videoCDNListSelector, prop('secure'));
export const videoReconnectSelector = createSelector(videoSelector, propOr(0, 'reconnect'));
export const videoDelaySelector = createSelector(videoCDNListSelector, propOr('0', 'videoDelay'));
export const videoReadyStatusSelector = createSelector(videoSelector, propOr(false, 'ready'));
export const videoFullWidthSelector = createSelector(videoSelector, propOr(false, 'fullWidth'));