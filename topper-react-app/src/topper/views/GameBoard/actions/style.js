import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { hex2rgba, } from '../../../../tykhe/utils';

import { theme, } from '../../../../tykhe/bootstrap';

export const ACTION_WIDTH = 52;
export const ACTION_HEIGHT = 44;
export const LANDSCAPE_ACTION_WIDTH = 40;
export const LANDSCAPE_ACTION_HEIGHT = 32;

const { palette, } = theme;

export const Container = styled.button`
  margin: 0;
  border: 0;
  padding: 0;
  background: ${palette.background};
  width: ${ACTION_WIDTH}px;
  height: ${ACTION_HEIGHT}px;
  display: flex;
  justify-content: center;
  align-items: center;
  outline: none;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  flex: none;

  svg {
    fill: ${palette.foreground};
    color: ${palette.foreground};
  }

  @media all and (orientation: landscape) {
    width: ${LANDSCAPE_ACTION_WIDTH}px;
    height: ${LANDSCAPE_ACTION_HEIGHT}px;
    background: transparent;
    border: 1px solid ${hex2rgba(palette.foreground, 0.2)};
  }
`;

export const leftContainerClassName = css`
  border-radius: 0 8px 8px 0;

  @media all and (orientation: landscape) {
    border-radius: 5px;
    margin-right: 8px;
  }
`;

export const rightContainerClassName = css`
  border-radius: 8px 0 0 8px;

  @media all and (orientation: landscape) {
    border-radius: 5px;
    margin-left: 8px;
  }
`;
