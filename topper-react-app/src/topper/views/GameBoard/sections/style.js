import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { hex2rgba, } from '../../../../tykhe/utils';
import { SIZES, } from '../../../../tykhe/constants/es';

import { theme, } from '../../../../tykhe/bootstrap';
import { ACTION_WIDTH, } from '../actions/style';

export const HEADER_HEIGHT = 30;

const { palette, tints, } = theme;

export const Padding15 = styled.div`
  display: flex;
  height: 100%;
  width: 10vw;
`

export const Header = styled.header`
  height: ${HEADER_HEIGHT}px;
  position: relative;
  background: ${hex2rgba(palette.primary, tints.primary)};
  color: ${palette.foreground};
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  font-weight: bold;
  transform: translateY(0);
  transition: color 0.27s linear, transform 0.27s linear;
`;

export const Main = styled.div`
  height: calc(100% - ${HEADER_HEIGHT}px);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 1;
  transition: opacity 0.27s linear;
`;

export const Section = styled.section`
  height: 100%;
  top: 0;
  display: inline-block;
  vertical-align: top;
  position: relative;
  transition: flex 0.27s linear, height 0.27s linear;
  transform-origin: bottom center;

  :before {
    content: '';
    width: 100%;
    height: 100%;
    bottom: 0;
    left: 0;
    right 0;
    margin: auto 0;
    position: absolute;
    opacity: ${tints.primary};
  }
`;

export const Section2 = styled.section`
  height: 100%;
  top: 0;
  display: inline-block;
  vertical-align: top;
  position: relative;
  transition: flex 0.27s linear, height 0.27s linear;
  transform-origin: bottom center;

  :before {
    content: '';
    width: 100%;
    height: 100%;
    bottom: 0;
    left: 0;
    position: absolute;
  }
`;

export const mobileSideSection = css`
  width: ${ACTION_WIDTH}px;
  position: absolute;
  height: auto;
  top: ${SIZES.APPBAR_PORTRAIT_HEIGHT}px;
  bottom: 25%;
  transform: translate(0, 0);
  transition: transform 0.27s, opacity 0.27s;
  padding: 0;
  opacity: 1;
  z-index: 1;

  ${Main} {
    padding: 8px 0;
    margin: 0;
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    flex-flow: column nowrap;
    justify-content: flex-start;
  }

  :before {
    content: none;
  }

  :nth-of-type(2) {
    left: 0;
    ${Main} {
      align-items: flex-start;
      @media all and (orientation: landscape) {
        align-items: center;
        justify-content: flex-end;
        padding-left: 10px;
      }
    }
  }

  :last-of-type {
    right: 0;
    ${Main} {
      align-items: flex-end;
      @media all and (orientation: landscape) {
        align-items: center;
        justify-content: flex-start;
        padding-right: 52px;
      }
    }
  }

  @media all and (orientation: landscape) {
    height: 48px;
    width: ${ACTION_WIDTH}px;
    top: auto;
    bottom: -48px;
    z-index: 2;

    ${Main} {
      padding: 0;
      flex-flow: row-reverse nowrap;
    }
  }
`;

export const hiddenMobileSideSection = css`
  @media all and (orientation: portrait) {
    :nth-of-type(2) {
      transform: translate(-100%, 0);
    }

    :last-of-type {
      transform: translate(100%, 0);
    }
  }
  @media all and (orientation: landscape) {
    transform: translate(0, 100vh);
    pointer-events: none;
  }
`;

export const inactiveMainClassName = css`
  opacity: 0.4 !important;
  pointer-events: none;
`;

export const desktopMainClassName = css`
  transform: translateY(0);
  transition: transform 0.27s linear;
`;

export const mobileMainClassName = css`
  height: 100%;
`;
