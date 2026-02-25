import React from 'react';
import { object, } from 'prop-types';
import { connect, } from 'react-redux';
import { applySpec, isEmpty, } from 'ramda';
import { cx, } from '@emotion/css';
import bowser from 'bowser';

import { useIntl, } from '../../../tykhe/bootstrap';
import { BANKER, PLAYER, TIE, } from '../../constants/strings';
import { lastGameResultSelector, } from '../../store/selectors/game';
import { UI_CONFIG, } from '../../uiConfig';
import {
  bankerBackground,
  Container,
  mobileRibbon,
  mobileScoreGroup,
  playerBackground,
  Ribbon,
  Score,
  ScoreGroup,
  ScoreLabel,
  ScoreValue,
  tieBackground,
} from './style';

const isHandheld = bowser.mobile || bowser.tablet;
const classNameMap = {
  [PLAYER]: playerBackground,
  [BANKER]: bankerBackground,
  [TIE]: tieBackground,
};

const isDragonTiger = UI_CONFIG.isDragonTiger();
const isCricketWar = UI_CONFIG.isCricketWar();
const playerKey = (isDragonTiger && 'dragon') || (isCricketWar && 'bowler') || 'player';
const bankerKey = (isDragonTiger && 'tiger') || (isCricketWar && 'batsman') || 'banker';

function ResultDisplay({ lastGameResults, }) {
  const locales = useIntl({
    keys: {
      [PLAYER]: `baccarat_ui.game_result_${playerKey}_win`,
      [BANKER]: `baccarat_ui.game_result_${bankerKey}_win`,
      [TIE]: 'baccarat_ui.game_result_tie',
      playerLabel: `baccarat_ui.${playerKey}_label`,
      bankerLabel: `baccarat_ui.${bankerKey}_label`,
    },
  });

  if(isEmpty(lastGameResults)) return null
  else return (
    <Container data-e2e="result-display">
      <Score
        data-e2e="result-display-score"
        data-score-player={lastGameResults.playerHandValue}
        data-score-banker={lastGameResults.bankerHandValue}
      >
        <ScoreGroup className={cx(isHandheld && mobileScoreGroup)}>
          <ScoreLabel>
            {locales.playerLabel}
          </ScoreLabel>
          <ScoreValue data-e2e="score-value">
            {lastGameResults.playerHandValue}
          </ScoreValue>
        </ScoreGroup>
        <ScoreGroup className={cx(isHandheld && mobileScoreGroup)}>
          <ScoreLabel>
            {locales.bankerLabel}
          </ScoreLabel>
          <ScoreValue data-e2e="score-value">
            {lastGameResults.bankerHandValue}
          </ScoreValue>
        </ScoreGroup>
      </Score>
      <Ribbon
        className={cx(classNameMap[lastGameResults.WinningHand], isHandheld && mobileRibbon)}
        data-e2e="result-display-winner"
      >
        {locales[lastGameResults.WinningHand]}
      </Ribbon>
    </Container>
  );
}

ResultDisplay.propTypes = {
  lastGameResults: object,
};

const mstp = applySpec({
  lastGameResults: lastGameResultSelector,
});

export default connect(mstp)(ResultDisplay);
