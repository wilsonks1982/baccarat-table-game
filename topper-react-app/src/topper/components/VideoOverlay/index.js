import React, { useState, } from 'react';
import { cx, } from '@emotion/css';
import { applySpec, } from 'ramda';
import Bowser from 'bowser';
import { NO_MORE_BETS, } from '../../../tykhe/constants/es';
import { selectors, useGameStatus, useAppState, } from '../../../tykhe/bootstrap';

import { useOrientationChange, } from '../../../tykhe/hooks';
import { cardsSelector, } from '../../store/selectors/cards';
import { scoresConfigSelector, } from '../../store/selectors/config';
import {
  Container,
  showVideoOverlay,
  scaledDownClassName,
  mobileClassName,
} from './style';

import GameScore from './GameScore';
import VideoZoom from './VideoZoom';

const { videoFullWidthSelector, } = selectors;

const isHandheld = Bowser.mobile || Bowser.tablet;

const getScoresConfigPosition = (orientation, scoresConfig,) => {
  if (!isHandheld) return scoresConfig.desktop;

  return scoresConfig[orientation];
};


export default function VideoOverlay() {
  const gameStatus = useGameStatus();
  const [
    {
      isFullWidth,
      cards: { player, banker, },
      scoresConfig,
    },
  ] = useAppState(
    applySpec({
      isFullWidth: videoFullWidthSelector,
      scoresConfig: scoresConfigSelector,
      cards: cardsSelector,
    })
  );
  const [ isScoreHidden, setScoreHidden, ] = useState(false);

  const orientation = useOrientationChange();

  const { left, right, } = getScoresConfigPosition(orientation, scoresConfig,);

  return (
    <Container
      data-name="video-overlay"
      className={cx({
        [showVideoOverlay]: [ NO_MORE_BETS, ].includes(gameStatus),
        [scaledDownClassName]: !isFullWidth && isHandheld,
        [mobileClassName]: isHandheld,
      })}
    >
      <GameScore
        data-name="player-score"
        value={player.totalValue}
        hide={isScoreHidden}
        scoreConfig={{
          x: left.x || 0.1,
          y: left.y || 0.5,
        }}
      />
      <GameScore
        data-name="banker-score"
        value={banker.totalValue}
        hide={isScoreHidden}
        scoreConfig={{
          x: right.x || 0.9,
          y: right.y || 0.5,
        }}
      />
      <VideoZoom isMobile={isHandheld} onZoom={setScoreHidden} />
    </Container>
  );
}
