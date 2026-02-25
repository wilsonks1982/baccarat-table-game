import React, { useEffect, useMemo, useState, } from 'react';
import { useGameStatus, useIntl, } from '../../../../../tykhe/bootstrap';
import { useOrientationChange, } from '../../../../../tykhe/hooks';
import { fromEvent, } from 'rxjs';
import { delay, first, } from 'rxjs/operators';
import { NO_MORE_BETS, } from '../../../../../tykhe/constants/es';
import { bool, object, } from 'prop-types';
import { tooltipClassName, } from './style';
import { getVideoElement, } from '../util';

const ZoomTooltip = ({ showToolTip, toolTipPosition, toolTipTime, isVideoReady, }) => {
  const { show, hide, } = toolTipTime;
  const { portrait, landscape, } = toolTipPosition;
  const [ tooltipVisible, setTooltipVisible, ] = useState(false);
  const [ tooltipShown, setTooltipShown, ] = useState(false);
  const gameStatus = useGameStatus();
  const orientation = useOrientationChange();
  const { tapToZoomText, } = useIntl({
    keys: {
      tapToZoomText: 'general.tap_to_zoom',
    },
  });

  const isPortrait = useMemo(() => orientation === 'portrait', [ orientation, ]);

  useEffect(() => {
    if (tooltipShown || !isVideoReady) return;

    const videoEl = getVideoElement('h5live-video-container');

    if (!videoEl) return;

    setTooltipShown(true);

    const subscription = fromEvent(videoEl, 'play');
    let hideTooltipTimeout;

    subscription.pipe(first(), delay(show)).subscribe(() => {
      setTooltipVisible(true);
      if (!hideTooltipTimeout) {
        hideTooltipTimeout = setTimeout(() => {
          setTooltipVisible(false);
        }, hide);
      }
    });

    // eslint-disable-next-line
    return () => {
      subscription.unsubscribe && subscription.unsubscribe();
      clearTimeout(hideTooltipTimeout);
    };
  }, [ gameStatus, hide, show, tooltipShown, isVideoReady, ]);

  useEffect(() => {
    if (!isPortrait && gameStatus !== NO_MORE_BETS) {
      setTooltipVisible(false);
    }
  }, [ isPortrait, gameStatus, tooltipVisible, ]);

  const style = useMemo(() => {
    const { x, y, } = isPortrait ? portrait : landscape;

    return {
      top: `${y * 100}%`,
      left: `${x * 100}%`,
    };
  }, [ isPortrait, portrait, landscape, ]);

  return showToolTip && tooltipVisible ? (
    <div className={tooltipClassName}>
      <div className="container" style={style}>
        <div className="animation">
          <div className="background" />
          <div className="content">
            <p>
              {tapToZoomText}
            </p>
          </div>
        </div>
      </div>
    </div>
  ) : null;
};

ZoomTooltip.propTypes = {
  toolTipPosition: object,
  toolTipTime: object,
  showToolTip: bool,
  isVideoReady: bool,
};

export default ZoomTooltip;
