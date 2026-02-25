import styled from '@emotion/styled';
import { css, } from '@emotion/css';
import tinycolor from 'tinycolor2';
import { UI_CONFIG, } from '../../uiConfig';

const {
  COLORS: { PLAYER_COLOR, BANKER_COLOR, TIE_COLOR, },
} = UI_CONFIG;

const playerTransparent = tinycolor(PLAYER_COLOR)
  .setAlpha(0)
  .toString();
const playerMed = tinycolor(PLAYER_COLOR)
  .setAlpha(0.65)
  .toString();
const playerFull = tinycolor(PLAYER_COLOR)
  .setAlpha(0.9)
  .toString();

const bankerTransparent = tinycolor(BANKER_COLOR)
  .setAlpha(0)
  .toString();
const bankerMed = tinycolor(BANKER_COLOR)
  .setAlpha(0.65)
  .toString();
const bankerFull = tinycolor(BANKER_COLOR)
  .setAlpha(0.9)
  .toString();

const tieTransparent = tinycolor(TIE_COLOR)
  .setAlpha(0)
  .toString();
const tieMed = tinycolor(TIE_COLOR)
  .setAlpha(0.65)
  .toString();
const tieFull = tinycolor(TIE_COLOR)
  .setAlpha(0.9)
  .toString();

export const playerBackground = css`
  background-image: linear-gradient(
          to left,
          ${playerTransparent},
          ${playerMed} 16%,
          ${playerFull} 50%,
          ${playerMed} 84%,
          ${playerTransparent}
  );
`;

export const bankerBackground = css`
  background-image: linear-gradient(
          to left,
          ${bankerTransparent},
          ${bankerMed} 16%,
          ${bankerFull} 50%,
          ${bankerMed} 84%,
          ${bankerTransparent}
  );
`;

export const tieBackground = css`
  background-image: linear-gradient(
          to left,
          ${tieTransparent},
          ${tieMed} 16%,
          ${tieFull} 50%,
          ${tieMed} 84%,
          ${tieTransparent}
  );
`;

export const Container = styled.div`
  width: 100%;
  z-index: 100;
  background-color: rgb(28, 31, 62);
`;

export const Ribbon = styled.div`
  font-size: 24px;
  padding: 16px 128px;
  margin: auto;
  width: 100%;
  max-width: 456px;
  text-align: center;
  text-transform: uppercase;
`;

export const mobileRibbon = css`
  font-size: 16px;
  width: 60%;
  max-width: none;
  padding: 8px 64px;
`;

export const Score = styled.div`
  font-size: 16px;
  font-weight: 900;
  display: flex;
  justify-content: center;
`;

export const ScoreGroup = styled.div`
  display: flex;
  align-items: center;
  margin: 16px;
  text-shadow: 1px 1px 1px #000;
  font-size: 32px;
  
  &:first-child {
    justify-content: flex-end;
  }

  &:last-child {
    justify-content: flex-start;
    flex-flow: row-reverse;
  }
`;

export const mobileScoreGroup = css`
  margin: 4px 16px;
  font-size: 18px;

  span[data-e2e='score-value'] {
    font-size: 22px;
  }
`;

export const ScoreLabel = styled.span`
  margin: 8px 14px;
  text-transform: uppercase;
`;

export const ScoreValue = styled.span`
  font-size: 40px;
`;
