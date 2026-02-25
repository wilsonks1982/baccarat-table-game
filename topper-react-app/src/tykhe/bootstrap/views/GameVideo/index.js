var _config$props;

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

import React, { lazy, Suspense, useMemo, useContext, useEffect } from 'react';
import { VIDEO } from '../../../constants/es';
import { cx } from '@emotion/css';
import { useOrientationChange } from '../../../hooks';
import bowser from 'bowser';
import { func, object, bool, array, number, string } from 'prop-types';
import { applySpec, evolve, compose, tap, mergeDeepRight } from 'ramda';
import { connect } from 'react-redux';
import VideoPlayer from './VideoPlayer';
import { VideoContext } from '../../contexts';
import videoActions from '../../store/actions/video';
import { videoStreamsEntriesSelector, videoStreamsStartIndexSelector, videoFullWidthSelector, videoIsSecureSelector, userSelector, tableSelector, volumeSelector, isBlackjackSelector, isBaccaratSelector, videoSelectedStreamSelector, videoCurrentAngleSelector, abrAdaptionRuleSelector, selectedStreamQualitySelector } from '../../store/selectors';
import { VideoContainer, mobileClassName, fullWidthVideo, hideTintClassName } from './style';
import { videoElementCss } from './VideoPlayer/style';
import config from '../../config';
import { getYouboraEvents, YouboraPlugin } from './youbora';
import { NANOCOSMOS_ACCOUNT_ID, NANOCOSMOS_ACCOUNT_KEY, NANOCOSMOS_EVENT, NANOCOSMOS_LOG_INTERVAL } from '../../store/constants/video';
import { VIDEO_CONTAINER_ID, BASE_EVENTS } from './constants';
import { SECURE_SOURCE_OPTIONS } from './VideoPlayer/constants';
const VideoOverlay = /*#__PURE__*/lazy(config.components.VideoOverlay || ( () => Promise.resolve({ default: () => null, })));
const Renderer = /*#__PURE__*/lazy(config.hocs.VideoContainer || (() => import('./Renderer')));
const {
  className: gameVideoConfigClassName,
  gameVideoConfig = {},
  ...gameVideoConfigProps
} = ((_config$props = config.props) === null || _config$props === void 0 ? void 0 : _config$props.GameVideo) || {};
const isHandheld = bowser.tablet || bowser.mobile;
/**
 * Nanoplayer removes the styling / alters the iframe on orientation change
 * We need to ensure the styles are in place
 *
 * There's another iframe used by Nanoplayer for controls/video overlay
 * There's no easy way to identify which iframe contains the <video/> so we go though all of them
 */

function updateVideoIframe() {
  const iframes = document.querySelectorAll(`#${VIDEO_CONTAINER_ID} iframe`);
  iframes.forEach(iframe => {
    iframe.style.left = 'initial';
    const doc = iframe.contentDocument;
    if (doc.head.textContent !== '') return;
    const style = doc.createElement('style');
    doc.head.appendChild(style);
    style.type = 'text/css';

    try {
      style.styleSheet.cssText = videoElementCss;
    } catch (error) {
      style.appendChild(doc.createTextNode(videoElementCss));
    }
  });
}

const composeHandler = fn => hnd => compose(fn, tap(hnd));

const GameVideo = ({
  selectedStream,
  videoFailure,
  user,
  table,
  fullWidth,
  volume,
  videoSet,
  videoError,
  videoPlay,
  videoPause,
  videoReady,
  currentAngle,
  secure,
  streamEntries,
  startIndex,
  isBlackjack,
  isBaccarat,
  abrAdaptionRule,
  selectedStreamQuality
}) => {
  const youboraEvents = useMemo(() => getYouboraEvents(user, table, selectedStream), [user, table, selectedStream]);
  const events = useMemo(() => evolve({
    [VIDEO.ON_LOADING]: composeHandler(() => {
      videoSet({
        loading: true
      });
    }),
    [VIDEO.ON_STREAM_INFO]: composeHandler(({
      data: {
        streamInfo
      } = {}
    } = {}) => {
      updateVideoIframe();
      videoSet({
        streamInfo
      });
    }),
    [VIDEO.ON_STREAM_INFO_UPDATE]: composeHandler(({
      data: {
        streamInfo
      } = {}
    } = {}) => {
      videoSet({
        streamInfo
      });
    }),
    [VIDEO.ON_WARNING]: composeHandler(({
      data
    }) => {
      videoSet({
        warning: data,
        loading: false
      });
    }),
    [VIDEO.ON_ERROR]: composeHandler(({
      data
    }) => {
      videoError(data);
      videoSet({
        error: data,
        loading: false
      });
    }),
    [VIDEO.ON_PLAY]: composeHandler(() => {
      videoPlay();
    }),
    [VIDEO.ON_PAUSE]: composeHandler(({
      data
    }) => {
      videoPause(data);
    }),
    [VIDEO.ON_READY]: composeHandler(() => {
      videoReady({
        VideoPlayer
      });
    })
  }, process.env.REACT_APP_GAME_YOUBORA_ENABLED ? youboraEvents : BASE_EVENTS.reduce((acc, event) => ({ ...acc,
    [event]: () => {}
  }), {})), [videoError, videoPause, videoPlay, videoReady, videoSet, youboraEvents]);
  const {
    setVideoLoaded
  } = useContext(VideoContext); // Player config shouldn't need updates since VideoPlayer uses it for init

  const playerConfig = useMemo(() => {
    const defaultPlayerConfig = {
      playback: {
        autoplay: !isHandheld,
        muted: volume.muted
      },
      metrics: {
        accountId: NANOCOSMOS_ACCOUNT_ID,
        accountKey: NANOCOSMOS_ACCOUNT_KEY,
        userId: `${user.operatorId}|${user.uid}`,
        eventId: NANOCOSMOS_EVENT,
        statsInterval: NANOCOSMOS_LOG_INTERVAL
      },
      style: {
        backgroundColor: 'currentColor',
        scaling: 'crop'
      }
    };
    return mergeDeepRight(defaultPlayerConfig, gameVideoConfig);
  }, [user.operatorId, user.uid, volume.muted]);
  const orientation = useOrientationChange();
  useEffect(() => {
    updateVideoIframe();
  }, [orientation]);
  const secureOptions = useMemo(() => ({ ...SECURE_SOURCE_OPTIONS,
    adaption: {
      rule: selectedStreamQuality ? 'none' : abrAdaptionRule
    }
  }), [abrAdaptionRule, selectedStreamQuality]);
  useEffect(() => {
    // Update source on angle change only on secure streams
    if (VideoPlayer !== null && VideoPlayer !== void 0 && VideoPlayer.player && secure) {
      VideoPlayer.player.updateSource({
        entries: streamEntries,
        startIndex: selectedStreamQuality ? selectedStreamQuality.index : startIndex,
        options: secureOptions
      });
    }
  }, [secure, startIndex, streamEntries, currentAngle, secureOptions, selectedStreamQuality]);
  return /*#__PURE__*/React.createElement(VideoContainer, _extends({
    className: cx({
      [mobileClassName]: isHandheld,
      [fullWidthVideo]: fullWidth,
      [hideTintClassName]: isBlackjack || isBaccarat
    }, gameVideoConfigClassName)
  }, gameVideoConfigProps, {
    "data-e2e": "game-video"
  }), /*#__PURE__*/React.createElement(Suspense, {
    fallback: null
  }, /*#__PURE__*/React.createElement(Renderer, null, (configProps = {}) => /*#__PURE__*/React.createElement(VideoPlayer, {
    configProps: configProps,
    events: events,
    config: playerConfig,
    selectedStream: selectedStream,
    secure: secure,
    hideControls: true,
    streamEntries: streamEntries,
    startIndex: startIndex,
    onCatchError: videoFailure,
    secureOptions: secureOptions,
    onInit: playerInstance => {
      YouboraPlugin.getAdapter().setPlayer(playerInstance);
      setVideoLoaded(true);
    }
  }))), /*#__PURE__*/React.createElement(VideoOverlay, null));
};

const mapStateToProps = applySpec({
  secure: videoIsSecureSelector,
  streamEntries: videoStreamsEntriesSelector,
  startIndex: videoStreamsStartIndexSelector,
  selectedStream: videoSelectedStreamSelector,
  selectedStreamQuality: selectedStreamQualitySelector,
  currentAngle: videoCurrentAngleSelector,
  user: userSelector,
  volume: volumeSelector,
  table: tableSelector,
  fullWidth: videoFullWidthSelector,
  isBlackjack: isBlackjackSelector,
  isBaccarat: isBaccaratSelector,
  abrAdaptionRule: abrAdaptionRuleSelector
});
const {
  video
} = videoActions;
const mapDispatchToProps = {
  videoFailure: video.failure,
  videoSet: video.set,
  videoReady: video.ready,
  videoInit: video.init,
  videoPause: video.pause,
  videoError: video.error,
  videoPlay: video.play
};
GameVideo.propTypes = {
  secure: bool,
  currentAngle: string,
  table: object,
  selectedStream: object,
  selectedStreamQuality: object,
  videoFailure: func,
  videoSet: func,
  videoReady: func,
  videoPause: func,
  videoError: func,
  videoPlay: func,
  user: object,
  volume: object,
  fullWidth: bool,
  streamEntries: array,
  startIndex: number,
  isBlackjack: bool,
  isBaccarat: bool,
  abrAdaptionRule: string
};
export default connect(mapStateToProps, mapDispatchToProps)(GameVideo);