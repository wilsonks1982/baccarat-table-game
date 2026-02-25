import React from 'react';
import { number, object, } from 'prop-types';
import { connect, } from 'react-redux';
import { applySpec, isNil, } from 'ramda';
import { Icon, Tooltip, } from '../../../tykhe/primitives';
import { useIntl, } from '../../../tykhe/bootstrap';
import {
  BankerPreviewButton, Column, Container, GridItem, PlayerPreviewButton,
} from './style';

import circle from '../../assets/icons/circle.svg';
import ring from '../../assets/icons/ring.svg';
import slash from '../../assets/icons/slash.svg';

import { NEUTRAL_COLOR, } from '../../constants/colors';
import {
  BANKER, BIG_EYE, COCKROACH, PLAYER, SMALL,
} from '../../constants/strings';
import { roadsPreviewsSelector, } from '../../store/selectors/roads';
import { Consumer as PreviewConsumer, } from '../../contexts/preview';
import { UI_CONFIG, } from '../../uiConfig';

const {
  COLORS: { PLAYER_COLOR, BANKER_COLOR, },
  SIGNS: { PLAYER_SIGN, BANKER_SIGN, },
  ICONS: { PLAYER_ICON, BANKER_ICON, },
} = UI_CONFIG;

function getIconColor(item) {
  if (!item) return NEUTRAL_COLOR;

  return item.WinningHand === PLAYER ? PLAYER_COLOR : BANKER_COLOR;
}

function RoadPreview({
  previews,
  iconSize,
  children,
  ...props
}) {
  const { askPBTooltip, } = useIntl({
    keys: { askPBTooltip: 'baccarat_ui.ask_pb_tooltip', },
  });

  return (
    <PreviewConsumer>
      {({ toggle, }) => {
        function togglePlayer() {
          toggle(PLAYER);
        }
        function toggleBanker() {
          toggle(BANKER);
        }
        function toggleNull() {
          toggle(null);
        }

        const colors = {
          [PLAYER]: {
            [BIG_EYE]: getIconColor(previews[PLAYER][BIG_EYE]),
            [SMALL]: getIconColor(previews[PLAYER][SMALL]),
            [COCKROACH]: getIconColor(previews[PLAYER][COCKROACH]),
          },
          [BANKER]: {
            [BIG_EYE]: getIconColor(previews[BANKER][BIG_EYE]),
            [SMALL]: getIconColor(previews[BANKER][SMALL]),
            [COCKROACH]: getIconColor(previews[BANKER][COCKROACH]),
          },
        };

        return children ? (
          children({ colors, togglePlayer, toggleBanker, toggleNull, })
        ) : (
          <Tooltip tooltip={askPBTooltip} yOffset={-30} align="top">
            {({ onMouseEnter, onMouseLeave, targetRef, }) => (
              <Container
                {...props}
                onMouseLeave={() => {
                  toggleNull();
                  onMouseLeave();
                }}
                onMouseEnter={onMouseEnter}
                innerRef={targetRef}
                data-e2e="ask-pb"
              >
                <Column id="ask-player" onClick={togglePlayer}>
                  <PlayerPreviewButton data-e2e="ask-pb-player-preview-toggle">
                    {isNil(PLAYER_ICON) ? PLAYER_SIGN : <Icon size={16} svg={PLAYER_ICON} />}
                  </PlayerPreviewButton>
                  <GridItem
                    data-e2e="ask-pb-big-eye-player"
                    data-color={(previews[PLAYER][BIG_EYE] || {}).WinningHand}
                  >
                    <Icon
                      color={colors[PLAYER][BIG_EYE]}
                      svg={ring}
                      size={iconSize}
                    />
                  </GridItem>
                  <GridItem
                    data-e2e="ask-pb-small-player"
                    data-color={(previews[PLAYER][SMALL] || {}).WinningHand}
                  >
                    <Icon
                      color={colors[PLAYER][SMALL]}
                      svg={circle}
                      size={iconSize}
                    />
                  </GridItem>
                  <GridItem
                    data-e2e="ask-pb-cockroach-player"
                    data-color={(previews[PLAYER][COCKROACH] || {}).WinningHand}
                  >
                    <Icon
                      color={colors[PLAYER][COCKROACH]}
                      svg={slash}
                      size={iconSize}
                    />
                  </GridItem>
                </Column>
                <Column id="ask-banker" onClick={toggleBanker}>
                  <BankerPreviewButton data-e2e="ask-pb-banker-preview-toggle">
                    {isNil(BANKER_ICON) ? BANKER_SIGN : <Icon size={16} svg={BANKER_ICON} />}
                  </BankerPreviewButton>
                  <GridItem
                    data-e2e="ask-pb-big-eye-banker"
                    data-color={(previews[BANKER][BIG_EYE] || {}).WinningHand}
                  >
                    <Icon
                      color={colors[BANKER][BIG_EYE]}
                      svg={ring}
                      size={iconSize}
                    />
                  </GridItem>
                  <GridItem
                    data-e2e="ask-pb-small-banker"
                    data-color={(previews[BANKER][SMALL] || {}).WinningHand}
                  >
                    <Icon
                      color={colors[BANKER][SMALL]}
                      svg={circle}
                      size={iconSize}
                    />
                  </GridItem>
                  <GridItem
                    data-e2e="ask-pb-cockroach-banker"
                    data-color={(previews[BANKER][COCKROACH] || {}).WinningHand}
                  >
                    <Icon
                      color={colors[BANKER][COCKROACH]}
                      svg={slash}
                      size={iconSize}
                    />
                  </GridItem>
                </Column>
              </Container>
            )}
          </Tooltip>
        );
      }}
    </PreviewConsumer>
  );
}

RoadPreview.propTypes = {
  previews: object,
  iconSize: number,
};

export default connect(
  applySpec({
    previews: roadsPreviewsSelector,
  })
)(RoadPreview);
