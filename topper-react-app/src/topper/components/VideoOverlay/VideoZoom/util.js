import { NO_MORE_BETS, } from '../../../../tykhe/constants/es';
import { useEffect, useMemo, } from 'react';
import { useOrientationChange, } from '../../../../tykhe/hooks';
import { zoomClassName, } from './style';

export function getVideoElement(id = 'video-container') {
  const videoEl = document.getElementById(id);

  const iframeVideo = document.querySelector('iframe[name*="h5live"]');

  if (!videoEl && iframeVideo) {
    return iframeVideo.contentWindow.document.getElementById(id);
  }

  return videoEl;
}

const getTransformValues = (x, y, isZoom, zoomFactor) => {
  const transformYValue = `${
    isZoom ? (0.5 - y) * 100 * (1 / zoomFactor) : 0
  }%`;
  const transformXValue = `${
    isZoom ? (0.5 - x) * 100 * (1 / zoomFactor) : 0
  }%`;

  return [ transformXValue, transformYValue, ];
};

export const useZoomContainerStyle = (x, y, width, height, isMobile, isZoom) => {
  const shouldZoom = isZoom || isMobile;
  return useMemo(() => ({
    width: shouldZoom ? '100%' : `${width}px`,
    height: shouldZoom ? '100%' : `${height}px`,
    transform: `${
      shouldZoom
        ? 'scale(1.53) translate(0,0)'
        : 'scale(1) translate(-50%, -50%)'
    }`,
    position: 'absolute',
    top: shouldZoom ? '0%' : `${y * 100}%`,
    left: shouldZoom ? '0%' : `${x * 100}%`,
    cursor: isZoom ? 'zoom-out' : 'zoom-in',
  }), [ x, y, width, height, shouldZoom, isZoom, ]);
};

export const useVideoContainerEffect = (isZoom, zoomFactor, x, y, isMobile, isVideoReady, videoContainerRef) => {
  useEffect(() => {
    if (!isVideoReady) return;

    videoContainerRef.current = getVideoElement('video-container');

    if (!videoContainerRef.current) return;

    videoContainerRef.current.classList.add(zoomClassName);

    const [ transformXValue, transformYValue, ] = getTransformValues(x, y, isZoom, zoomFactor);

    const rotationDegrees = isMobile ? '0deg' : '0.01deg';

    videoContainerRef.current.style.transform = isZoom
      ? `scale(${zoomFactor})
        rotate(${rotationDegrees})
        translate(${transformXValue},${transformYValue})`
      : 'scale(1) rotate(0deg) translate(0,0)';

    videoContainerRef.current.style.transformOrigin = `${x * 100}% ${y * 100}%`;
  }, [ isZoom, zoomFactor, x, y, isMobile, isVideoReady, videoContainerRef, ]);
};

export const useGameBoardEffect = (gameStatus, isLandscape) => {
  useEffect(() => {
    const gameBoard = document.querySelector('[data-name="game-board"]');

    if (!gameBoard) return;

    gameBoard.style.pointerEvents = gameStatus === NO_MORE_BETS && isLandscape ? 'none' : 'all';
  }, [ gameStatus, isLandscape, ]);
};

export const useZoomEffect = (isZoom, onZoom,) => {
  useEffect(() => {
    onZoom(isZoom);
  }, [ isZoom, onZoom, ]);
};

export const useLandscape = (isMobile,) => {
  const orientation = useOrientationChange();

  return orientation === 'landscape' && isMobile;
};
