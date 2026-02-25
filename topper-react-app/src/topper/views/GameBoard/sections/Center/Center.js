import React from 'react';
import { cx, } from '@emotion/css';
import bowser from 'bowser';
import { bool, } from 'prop-types';
import { GameStatusProvider, } from '../../../../../tykhe/bootstrap';


import {
  Section, Header, Main, mobileMainClassName, desktopMainClassName,
} from '../style';
import {
  sectionClassName,
  headerClassName,
  mobileGridSection,
  desktopGridClassName,
  idleMobileGridSection,
  GameStatusLabel,
  progressBarAnimation,
} from './style';

const isHandheld = bowser.mobile || bowser.tablet;

const Center = ({ children, className, showTimer, inactive, ...rest }) => (
  <Section
    className={cx(
      sectionClassName,
      {
        [idleMobileGridSection]: isHandheld && inactive,
      },
      isHandheld ? mobileGridSection : desktopGridClassName,
      className
    )}
    {...rest}
  >
    {!isHandheld && (
      <GameStatusProvider key="gameStatus">
        {({ scaleProgress, duration, label, color, roundStatus, timeDisplay, count, }) => (
          <Header
            className={cx(headerClassName, { [progressBarAnimation]: count > 0, })}
            style={{
              '--duration': `${duration}s`,
              '--remaining': Math.ceil(scaleProgress),
              '--color': color,
            }}
            data-e2e="progress-bar"
            data-current-seconds={count}
            data-round-status={roundStatus}
          >
            <GameStatusLabel>
              <span>
                {timeDisplay}
              </span>
              {' '}
              {label}
            </GameStatusLabel>
          </Header>
        )}
      </GameStatusProvider>
    )}
    <Main className={isHandheld ? mobileMainClassName : desktopMainClassName}>
      {children}
    </Main>
  </Section>
);

Center.propTypes = {
  showTimer: bool,
  inactive: bool,
};

export default Center;
