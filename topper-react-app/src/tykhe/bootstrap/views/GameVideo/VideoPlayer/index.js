function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

import React, { Component } from 'react';
import { string, func, oneOf, shape, bool, object, number, array } from 'prop-types';
import { mergeDeepRight } from 'ramda';
import { VIDEO } from '../../../../constants/es';
import './vendor/nanoplayer';
import { VideoWrapper } from './style';
import { VIDEO_CONTAINER_ID } from '../constants';
const {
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
} = VIDEO;

class VideoPlayer extends Component {
  static pause() {
    if (VideoPlayer.isReady()) {
      VideoPlayer.player.pause();
    }
  }

  static play() {
    if (VideoPlayer.isReady()) {
      VideoPlayer.player.play();
    }
  }

  static mute() {
    if (VideoPlayer.isReady()) {
      VideoPlayer.player.mute();
    }
  }

  static unmute() {
    if (VideoPlayer.isReady()) {
      VideoPlayer.player.unmute();
    }
  }

  static volume(value) {
    if (VideoPlayer.isReady()) {
      VideoPlayer.player.setVolume(value);
    }
  }

  static isReady() {
    return !!VideoPlayer.player;
  }

  static destroy() {
    VideoPlayer.player.destroy();
    VideoPlayer.player = null;
  }

  static getInstance() {
    return VideoPlayer.player;
  }

  constructor() {
    super();

    _defineProperty(this, "initReconnect", () => {
      const {
        playPauseInterval
      } = this.props;
      setInterval(() => {
        if (VideoPlayer.isReady()) {
          VideoPlayer.pause();
          VideoPlayer.play();
        }
      }, playPauseInterval || VideoPlayer.PLAY_PAUSE_INTERVAL);
    });

    _defineProperty(this, "createInstance", () => {
      const {
        onInit,
        events,
        config,
        secure,
        selectedStream,
        playPauseInterval,
        streamEntries = [],
        startIndex = 0,
        secureOptions
      } = this.props;
      if (VideoPlayer.player || !selectedStream) return;
      let source = {
        entries: [{
          bintu: {
            apiurl: selectedStream.h5live.rtmp.url,
            streamid: selectedStream.h5live.rtmp.streamname
          }
        }],
        startIndex: 0
      };

      if (secure) {
        source = {
          entries: streamEntries,
          startIndex,
          options: secureOptions
        };
      }

      const initialConfig = {
        source,
        playback: {
          autoplay: true,
          automute: true,
          muted: false
        },
        events: {},
        style: {
          controls: false,
          width: '100%',
          height: '100%',
          interactive: true,
          keepFrame: true
        }
      }; // eslint-disable-next-line no-return-assign

      Object.keys(events).map(eventName => initialConfig.events[eventName] = events[eventName]);
      VideoPlayer.player = new window.NanoPlayer(VideoPlayer.playerId);
      VideoPlayer.player.setup(mergeDeepRight(initialConfig, config)).then(() => {
        onInit(VideoPlayer.player);
        playPauseInterval && this.initReconnect();
      }).catch(this.props.onCatchError);
      if (process.env !== 'production') window.VideoPlayer = VideoPlayer;
    });

    if (document.getElementById(VideoPlayer.playerId)) {
      this.props.onCatchError(new Error('Cannot construct Video'));
    }
  }

  componentDidMount() {
    this.createInstance();
  }

  render() {
    const {
      hideControls,
      configProps
    } = this.props;
    return /*#__PURE__*/React.createElement(VideoWrapper, _extends({
      hideControls: hideControls
    }, configProps, {
      id: VideoPlayer.playerId
    }));
  }

}

_defineProperty(VideoPlayer, "playerId", VIDEO_CONTAINER_ID);

_defineProperty(VideoPlayer, "PLAY_PAUSE_INTERVAL", 5 * 60 * 1000);

_defineProperty(VideoPlayer, "player", null);

VideoPlayer.defaultProps = {
  onInit: () => {},
  onCatchError: () => {},
  events: {},
  config: {},
  hideControls: false
};
VideoPlayer.propTypes = {
  secure: bool,
  selectedStream: object,
  streamEntries: array,
  startIndex: number,
  isHandheld: bool,
  tokenValue: string,
  tokenOptions: string,
  playPauseInterval: number,
  onInit: func,
  onCatchError: func,
  hideControls: bool,
  config: object,
  configProps: object,
  events: shape({
    [oneOf([ON_ERROR, ON_LOADING, ON_META_DATA, ON_MUTE, ON_PAUSE, ON_PLAY, ON_READY, ON_START_BUFFERING, ON_STATS, ON_STOP_BUFFERING, ON_STREAM_INFO, ON_STREAM_INFO_UPDATE, ON_UNMUTE, ON_VOLUME_CHANGE, ON_WARNING])]: func
  }),
  secureOptions: object
};
export default VideoPlayer;