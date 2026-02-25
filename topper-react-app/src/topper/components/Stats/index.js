import React, { Fragment, } from 'react';
import { bool, number, shape, } from 'prop-types';
import { Icon, } from '../../../tykhe/primitives';
import { Container, GridItem, } from './style';
import circleTextIcon from '../../assets/icons/circle_text.svg';
import playerPair from '../../assets/icons/player_pair.svg';
import bankerPair from '../../assets/icons/banker_pair.svg';

import { Consumer as StatsConsumer, } from '../../contexts/stats';
import { UI_CONFIG, } from '../../uiConfig';
import { getCircleSVG, mapSvg, } from '../../views/GameBoard/sections/Bottom/svgUtils';

const {
  COLORS: { PLAYER_COLOR, BANKER_COLOR, TIE_COLOR, },
  SIGNS: { PLAYER_SIGN, BANKER_SIGN, TIE_SIGN, },
  ICONS: { PLAYER_ICON, BANKER_ICON, },
} = UI_CONFIG;

const isDragonTiger = UI_CONFIG.isDragonTiger();
const isCricketWar = UI_CONFIG.isCricketWar();


export default function Stats({ hidePairs, ...props }) {
  return (
    <StatsConsumer>
      {({ stats, }) => (
        <Container {...props} data-e2e="stats-grid">
          <GridItem data-e2e="stats-count-label">
            {'#'}
          </GridItem>
          <GridItem data-e2e="stats-count-value">
            {stats.count}
          </GridItem>
          <GridItem data-e2e="stats-player-wins-label">
            <Icon
              size={16}
              color={PLAYER_COLOR}
              svg={getCircleSVG(PLAYER_ICON)}
              map={mapSvg(PLAYER_SIGN, PLAYER_ICON)}
            />
          </GridItem>
          <GridItem data-e2e="stats-player-wins-value">
            {stats.Player}
          </GridItem>
          <GridItem data-e2e="stats-banker-wins-label">
            <Icon
              size={16}
              color={BANKER_COLOR}
              svg={getCircleSVG(BANKER_ICON)}
              map={mapSvg(BANKER_SIGN, BANKER_ICON)}
            />
          </GridItem>
          <GridItem data-e2e="stats-banker-wins-value">
            {stats.Banker}
          </GridItem>
          <GridItem data-e2e="stats-tie-label">
            <Icon
              color={TIE_COLOR}
              svg={circleTextIcon}
              map={(svg) => svg.replace('{{text}}', TIE_SIGN)}
            />
          </GridItem>
          <GridItem data-e2e="stats-tie-value">
            {stats.Tie}
          </GridItem>
          {!hidePairs && !isDragonTiger && !isCricketWar && (
            <Fragment>
              <GridItem data-e2e="stats-player-pairs-label">
                <Icon color={PLAYER_COLOR} svg={playerPair} />
              </GridItem>
              <GridItem data-e2e="stats-player-pairs-value">
                {stats.playerPairs}
              </GridItem>
              <GridItem data-e2e="stats-banker-pairs-label">
                <Icon color={BANKER_COLOR} svg={bankerPair} />
              </GridItem>
              <GridItem data-e2e="stats-banker-pairs-value">
                {stats.bankerPairs}
              </GridItem>
            </Fragment>
          )}
        </Container>
      )}
    </StatsConsumer>
  );
}

const statsType = shape({
  count: number,
  Player: number,
  Banker: number,
  Tie: number,
  playerPairs: number,
  bankerPairs: number,
});

Stats.propTypes = {
  stats: statsType,
  hidePairs: bool,
};
