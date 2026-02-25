import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { theme, } from '../../../../../tykhe/bootstrap';

import { HEADER_HEIGHT, } from '../../sections/style';

const LAST_ROUNDS_MARGIN = 4;
const { palette, } = theme;

export const Container = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;

export const StatsContainer = styled.div`
  position: relative;
  overflow: hidden;
  width: 100%;
  z-index: 0;
  height: calc(100% - ${HEADER_HEIGHT + LAST_ROUNDS_MARGIN * 2}px);
`;

export const statsTable = css`
  height: calc(50% - ${HEADER_HEIGHT + LAST_ROUNDS_MARGIN * 2}px);
  transition: height 0.27s;
  overflow: hidden;
  position: absolute;
  left: 0;
  right: 0;
  margin: auto;
  top: 0;
  bottom: auto;
  padding: 0 16px;
`;

export const statsTableExpanded = css`
  height: 50%;
  bottom: 0;
  top: auto;
`;

export const statsWheel = css`
  opacity: 0;
  height: 50%;
  padding: 8px 16px;
  transition: opacity 0.12s;
  position: relative;
  overflow: hidden;
`;

export const statsWheelExpanded = css`
  height: 50%;
  opacity: 1;
  transition: opacity 0.27s;
`;

export const RoundsContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${palette.primary};
  margin: 4px 0;
  height: ${HEADER_HEIGHT}px;
  width: 100%;
`;

export const toggleRoundsIconClassName = css`
  margin-left: auto;
  margin-right: 16px;
  cursor: pointer;
`;

export const LastSpinsContainer = styled.div`
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 0;
  transition: height 0.27s;
`;

export const lastSpinsExpandedClassName = css`
  height: calc(100% - ${HEADER_HEIGHT + LAST_ROUNDS_MARGIN * 2}px);
`;
