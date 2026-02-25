import styled from '@emotion/styled';
import { css, keyframes, } from '@emotion/css';

import { CARD_SLIDE_SIZE, } from './constants';

const enterKeyframe = keyframes`
  0% {
    opacity: 0;
    transform: translateY(-${CARD_SLIDE_SIZE}px);
  }
  25%, 100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

const playerSideCardEnter = keyframes`
  0% {
    opacity: 0;
    transform: translateY(${CARD_SLIDE_SIZE}px);
  }
  25%, 100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const playerSideCardAnimation = css`
  animation: ${playerSideCardEnter} 1s forwards ease-in;
`;

export const cardEnterAnimation = css`
  animation: ${enterKeyframe} 1s forwards ease-in;
`;

export const ContainerSVG = styled.svg`
  overflow: visible;
`;
