import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { hex2rgba, } from '../../../../../tykhe/utils';

import { theme, } from '../../../../../tykhe/bootstrap';
import { Main, } from '../style';
import { ACTION_WIDTH, } from '../../actions/style';

const { palette, tints, } = theme;

const progressBarKeyframe = keyframes`
  from {
    transform: scaleX(var(--remaining));
  }
  to {
    transform: scaleX(0);
  }
`;

export const progressBarAnimation = css`
  &::before {
    animation: ${progressBarKeyframe} var(--duration) linear;
  }
`;

export const sectionClassName = css`
  position: relative;
`;

export const headerClassName = css`
  --remaining: 1;
  --duration: 10s;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${palette.primaryContrast};
  fill: ${palette.primaryContrast};
  text-transform: uppercase;
  font-weight: bold;
  font-size: 14px;
  border: 1px solid ${hex2rgba(palette.primary, tints.primary)};
  position: relative;
  overflow: hidden;

  &:before {
    transform-origin: left;
    will-change: transform;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    content: '';
    width: 100%;
    background-color: var(--color);
    transition: background-color 1s linear, transform var(--duration) linear;
    z-index: -1;
  }
`;

export const desktopGridClassName = css`
  flex: 1.5;

  ${Main} {
    padding: 6px;
  }
`;

export const mobileGridSection = css`
  display: flex;
  position: relative;
  width: auto;
  height: 100%;
  top: 0;
  left: 0;
  right: 0;
  pointer-events: none;

  ${Main} {
    position: absolute;
    width: 100%;
    height: 100%;
    padding: 0 ${ACTION_WIDTH + 16}px;
    transition: height 0.27s linear;

    @media all and (orientation: landscape) {
      padding: 0;
    }
  }

  @media all and (orientation: landscape) {
    margin: 0 ${ACTION_WIDTH}px 0 0;
  }

  :before {
    content: none;
  }
`;

export const idleMobileGridSection = css`
  margin: 0;
  padding-bottom: 0;
  ${Main} {
    height: 100% !important;
    padding: 0 !important;
  }
`;

export const GameStatusLabel = styled.span`
  color: #fff;
  z-index: 1;
`;
