/* eslint-disable react/prop-types */
import React, { memo, useMemo, } from 'react';
import { cx, } from '@emotion/css';
import bowser from 'bowser';

import { useIntl, } from '../../../tykhe/bootstrap';
import { isNil, } from 'ramda';
import Chart from './Chart';
import {
  Charts,
  Container,
  firstChartClassName,
  Footer,
  mobileChartClassName,
  mobileChartsClassName,
  mobileContainerClassName,
  mobileFooter,
  mobileNoSecondChartClassName,
  secondChartClassName,
} from './style';
import StatsProvider from '../../providers/Stats';
import { NATURAL_COLOR, } from '../../constants/colors';
import { UI_CONFIG, } from '../../uiConfig';
import circleTextIcon from '../../assets/icons/circle_text.svg';
import circleIcon from '../../assets/icons/circle_icon.svg';

const {
  COLORS: { PLAYER_COLOR, BANKER_COLOR, TIE_COLOR, },
  SIGNS: { PLAYER_SIGN, BANKER_SIGN, TIE_SIGN, },
  ICONS: { PLAYER_ICON, BANKER_ICON, },
} = UI_CONFIG;

const isHandheld = bowser.mobile || bowser.tablet;
const getCircleSVG = (icon) => (!isNil(icon) ? circleIcon : circleTextIcon);
const mapSvg = (text, icon) => (svg) => (!isNil(icon) ? svg.replace('{{icon}}', icon) : svg.replace('{{text}}', text));

export const Statistics = memo(() => {
  const isDragonTiger = UI_CONFIG.isDragonTiger();
  const isCricketWar = UI_CONFIG.isCricketWar();

  const intlSpec = useMemo(() => ({
    keys: {
      player: (isDragonTiger && 'bets.dragon') || (isCricketWar && 'bets.bowler') || 'bets.player',
      banker: (isDragonTiger && 'bets.tiger') || (isCricketWar && 'bets.batsman') || 'bets.banker',
      tie: 'bets.tie',
      playerPairs: 'baccarat_ui.player_pairs',
      bankerPairs: 'baccarat_ui.banker_pairs',
      naturalHands: 'baccarat_ui.natural_hands',
      totalHands: 'games_ui.total_hands',
    },
  }), [ isDragonTiger, isCricketWar, ]);

  const locales = useIntl(intlSpec);
  const hasSecondChart = !isDragonTiger && !isCricketWar;

  return (
    <StatsProvider>
      {({
        stats: { Player = 0, Banker = 0, Tie = 0, playerPairs = 0, bankerPairs = 0, naturalHands = 0, count = 0, },
      }) => (
        <Container
          className={cx({ [mobileContainerClassName]: isHandheld, })}
        >
          <Charts
            className={cx({
              [mobileChartsClassName]: isHandheld,
              [mobileNoSecondChartClassName]: isHandheld && !hasSecondChart,
            })}
          >
            <Chart
              className={cx(firstChartClassName, { [mobileChartClassName]: isHandheld, })}
              total={count}
              data={[
                {
                  icon: getCircleSVG(PLAYER_ICON),
                  label: locales.player,
                  value: Player,
                  color: PLAYER_COLOR,
                  map: mapSvg(PLAYER_SIGN, PLAYER_ICON),
                },
                {
                  icon: getCircleSVG(BANKER_ICON),
                  label: locales.banker,
                  value: Banker,
                  color: BANKER_COLOR,
                  map: mapSvg(BANKER_SIGN, BANKER_ICON),
                },
                {
                  icon: circleTextIcon,
                  label: locales.tie,
                  value: Tie,
                  color: TIE_COLOR,
                  map: mapSvg(TIE_SIGN),
                },
              ]}
            />
            {hasSecondChart && (
              <Chart
                className={cx(secondChartClassName, { [mobileChartClassName]: isHandheld, })}
                total={playerPairs + bankerPairs + naturalHands}
                data={[
                  {
                    icon: circleTextIcon,
                    label: locales.playerPairs,
                    value: playerPairs,
                    color: PLAYER_COLOR,
                    map: mapSvg('P'),
                  },
                  {
                    icon: circleTextIcon,
                    label: locales.bankerPairs,
                    value: bankerPairs,
                    color: BANKER_COLOR,
                    map: mapSvg('P'),
                  },
                  {
                    icon: circleTextIcon,
                    label: locales.naturalHands,
                    value: naturalHands,
                    color: NATURAL_COLOR,
                    map: mapSvg(''),
                  },
                ]}
              />
            )}
          </Charts>
          <Footer className={cx({ [mobileFooter]: isHandheld, })}>
            {'#'} &nbsp;&nbsp;
            {locales.totalHands} &nbsp;&nbsp;&nbsp;&nbsp;
            {count}
          </Footer>
        </Container>
      )}
    </StatsProvider>
  );
});

export default Statistics;
