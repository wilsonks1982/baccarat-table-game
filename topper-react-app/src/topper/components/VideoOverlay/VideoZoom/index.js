import { selectors, useGameStatus, } from '../../../../tykhe/bootstrap';
import {
  bool, func, number, shape,
} from 'prop-types';
import { applySpec, } from 'ramda';
import React, { useRef, useState, } from 'react';
import { connect, } from 'react-redux';

import { zoomConfigSelector, } from '../../../store/selectors/config';
import {
  useGameBoardEffect,
  useLandscape,
  useVideoContainerEffect,
  useZoomContainerStyle, useZoomEffect,
} from './util';

import ZoomTooltip from './ZoomTooltip';
import ZoomContainer from './ZoomContainer';

const { videoReadyStatusSelector, } = selectors;

const VideoZoom = ({
  zoomConfig: {
    width,
    height,
    anchor,
    toolTipPosition,
    zoomFactor,
    zoomEnabled,
    toolTipTime,
  },
  isVideoReady,
  isMobile,
  onZoom,
}) => {
  const videoContainerRef = useRef(null);
  const gameStatus = useGameStatus();

  const [ isZoom, toggleZoom, ] = useState(false);
  const [ showTooltip, setTooltipVisible, ] = useState(isMobile);

  const { x, y, } = anchor;

  const isLandscape = useLandscape(isMobile,);

  const zoomContainerStyle = useZoomContainerStyle(x, y, width, height, isMobile, isZoom);

  useVideoContainerEffect(isZoom, zoomFactor, x, y, isMobile, isVideoReady, videoContainerRef);

  useGameBoardEffect(gameStatus, isLandscape);

  useZoomEffect(isZoom, onZoom,);

  return (
    <ZoomContainer zoomEnabled={zoomEnabled}>
      <div
        data-name="video-zoom"
        data-value={isZoom}
        style={zoomContainerStyle}
        onClick={() => {
          toggleZoom(!isZoom);
          setTooltipVisible(false);
        }}
      />
      <ZoomTooltip
        showToolTip={showTooltip}
        toolTipPosition={toolTipPosition}
        toolTipTime={toolTipTime}
        isVideoReady={isVideoReady}
      />
    </ZoomContainer>
  );
};

VideoZoom.defaultProps = {
  isVideoReady: false,
  zoomConfig: {
    width: 500,
    height: 300,
    anchor: {
      x: 0.5,
      y: 0.6,
    },
    toolTipPosition: {
      landscape: {
        x: 0.5,
        y: 0.5,
      },
      portrait: {
        x: 0.5,
        y: 0.5,
      },
    },
    toolTipTime: {
      show: 2000,
      hide: 5000,
    },
    zoomFactor: 1.7,
    zoomEnabled: true,
  },
};

VideoZoom.propTypes = {
  isVideoReady: bool,
  zoomConfig: shape({
    width: number,
    height: number,
    anchor: shape({
      x: number,
      y: number,
    }),
    toolTipPosition: shape({
      landscape: shape({
        x: number,
        y: number,
      }),
      portrait: shape({
        x: number,
        y: number,
      }),
    }),
    toolTipTime: shape({
      show: number,
      hide: number,
    }),
    zoomFactor: number,
    zoomEnabled: bool,
  }),
  isMobile: bool,
  onZoom: func,
};

const mapStateToProps = applySpec({
  zoomConfig: zoomConfigSelector,
  isVideoReady: videoReadyStatusSelector,
});

export default connect(mapStateToProps, null)(VideoZoom);
