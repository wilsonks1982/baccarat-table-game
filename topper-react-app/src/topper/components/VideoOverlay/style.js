import styled from '@emotion/styled';
import { css, } from '@emotion/css';
import { theme, } from '../../../tykhe/bootstrap';

const { palette, } = theme;

export const Container = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-flow: row nowrap;
  justify-content: space-evenly;
  align-items: center;
  will-change: opacity;
  transition: opacity 0.3s ease-in-out;
  div[data-name*="score"]{
    opacity: 0;
  }
  }
`;

export const showVideoOverlay = css`
   div[data-name*="score"]{
    opacity: 1;
  }
`;

export const Score = styled.div`
  position: absolute;
  height: 42px;
  width: 42px;
  border: 1px solid #343863;
  opacity: 0.9;
  border-radius: 8px;
  background-color: ${palette.background};
  user-select: none;
  transform: translate(-50%, -50%);

  span {
    display: flex;
    justify-content: center;
    align-items: center;
    color: #ffffff;
    font-family: Roboto;
    font-size: 28px;
    font-weight: 900;
    width: 100%;
    height: 100%;
  }
`;

export const scaledDownClassName = css`
  @media all and (orientation: portrait) {
    transform: scale(0.66);
  }
`;

export const mobileClassName = css`
  @media all and (orientation: portrait) {
    ${Score} {
      &:first-child {
        margin-right: 60vw;
      }
    }
  }
`;

export const hiddenClassName = css`
  display: none;
`;
