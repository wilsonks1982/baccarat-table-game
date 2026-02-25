import styled from '@emotion/styled'
import { css, keyframes } from "@emotion/css";
import tinycolor from 'tinycolor2';

const PLAYER_COLOR = '#1a5dc6';
const BANKER_COLOR = '#ce1822';
const TIE_COLOR = '#46a647';

import Background from '../../assets/images/Background.png';
import GameNameImg from '../../assets/images/BaccaratGameName.png'
import Banker from '../../assets/images/Banker.png';
import Player from '../../assets/images/Player.png';
import ClearShoeImg from '../../assets/images/trueClear.png';
import UpdateImg from '../../assets/images/trueUpdate.png';
import BetImg from '../../assets/images/trueBet.png';
import InfoImg from '../../assets/images/trueInfo.png';

import StartOffImg from '../../assets/images/start1.png';
import StartOnImg from '../../assets/images/start.png';
import ResetOnImg from '../../assets/images/reset.png';
import ResetOffImg from '../../assets/images/reset1.png';

import DealerGoldImg from '../../assets/images/DealerGold.png';

export const HEADER_HEIGHT = 30;

export const Container = styled.div`
  width: 1920px;
  height: 1200px;

  background-image: url(${Background});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;

  display:grid;
  grid-template-columns: repeat(48,40px);
  grid-template-rows: repeat(25,48px);

  transition: transform 0.2s linear;

`;


export const GameName = styled.div`
  position: absolute;
  width: 550px;
  height: 60px;
  bottom: 0%;
  left: 0%;

  background-image: url(${GameNameImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;

`

export const DealerGold = styled.div`
  position: absolute;
  width: 240px;
  height: 70px;
  bottom: 0%;
  right: 0%;

  background-image: url(${DealerGoldImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;

`

export const StatusTitle = styled.div`
  position: absolute;
  top: 94%;
  margin-left: 36px;
  width: 100%;
  text-align: center;
  text-transform: uppercase;
  font-size: 40px;
  color: burlywood;
`;


export const CenterContainer = styled.div`
  height: 100%;
  top: 0;
  display: inline-block;
  vertical-align: top;
  position: relative;
  transition: flex 0.27s linear, height 0.27s linear;
  transform-origin: bottom center;
  flex: 1;
`
export const Main = styled.div`
  height: calc(100% - ${HEADER_HEIGHT}px);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 1;
  transition: opacity 0.27s linear;
  perspective: 1000px;
  padding: 2px 0;

  padding: 4px 6px;
  height: 100%;

`;

export const inactiveGrid = css`
      pointer-events: none;
      * {
        pointer-events: none;
      }   
`;

export const tiltedGrid = css`
  @media (orientation: landscape) {
    transform: scale(0.7) rotateX(60deg);
    transform-origin: bottom;
    max-width: 800px;
  }
`;

export const BankerImg = styled.div`
  position: absolute;
  height: 12%;
  top: 5%;
  left: 18%;
  width: 18%;

  background-image: url(${Banker});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`
export const PlayerImg = styled.div`
  position: absolute;
  height: 12%;
  top: 5%;
  left: 68%;
  width: 18%;

  background-image: url(${Player});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`

export const StartBtnImg = styled.div`
  position: absolute;
  height: 12%;
  top: 78%;
  left: 16%;
  width: 18%;

  background-image: url(${StartOnImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`
export const ResetBtnImg = styled.div`
  position: absolute;
  height: 12%;
  top: 78%;
  left: 69%;
  width: 18%;

  background-image: url(${ResetOnImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`


export const StartBtnOffImg = styled.div`
  position: absolute;
  height: 12%;
  top: 78%;
  left: 16%;
  width: 18%;

  background-image: url(${StartOffImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`
export const ResetBtnOffImg = styled.div`
  position: absolute;
  height: 12%;
  top: 78%;
  left: 69%;
  width: 18%;

  background-image: url(${ResetOffImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`


export const ClearShoeBtnImg = styled.div`
  position: absolute;
  height: 12%;
  top: 6%;
  left: 35%;
  width: 7%;

  background-image: url(${ClearShoeImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`

export const UpdateBtnImg = styled.div`
  position: absolute;
  height: 12%;
  top: 6%;
  left: 62%;
  width: 7%;

  background-image: url(${UpdateImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`

export const BetDetailBtnImg = styled.div`
  position: absolute;
  height: 12%;
  top: 78%;
  left: 35%;
  width: 7%;

  background-image: url(${BetImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`



export const InfoBtnImg = styled.div`
  position: absolute;
  height: 12%;
  top: 78%;
  left: 62%;
  width: 7%;

  background-image: url(${InfoImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`


export const PlayerHandsContainer = styled.div`
  position: absolute;
  width: 50%;
  height: 32%;

  top: 18%;
  left: 54%;
  transition: transform 0.2s linear;
`

export const BankerHandsContainer = styled.div`
  position: absolute;
  width: 50%;
  height: 32%;

  top: 18%;
  left: 0%;
  transition: transform 0.2s linear;

`

export const PlayerHandsHandsFlex = styled.div`
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: opacity 0.27s linear 0s;
    flex-flow: column nowrap;
`

export const BankerHandsHandsFlex = styled.div`
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: opacity 0.27s linear 0s;
    flex-flow: column nowrap;
`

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


export const playerBackground = css`
  width: 100%;
  height: 20%;
  text-align: center;
  background-image: linear-gradient(
          to left,
          ${playerTransparent},
          ${playerMed} 16%,
          ${playerFull} 50%,
          ${playerMed} 84%,
          ${playerTransparent}
  );

  span {
    margin-top: 2px;
    font-family: Roboto;
    font-size: 40px;
    color: #ffb;
    padding-left: 4px;
  }

`;

export const bankerBackground = css`
  width: 100%;
  height: 20%;
  text-align: center;
  background-image: linear-gradient(
          to left,
          ${bankerTransparent},
          ${bankerMed} 16%,
          ${bankerFull} 50%,
          ${bankerMed} 84%,
          ${bankerTransparent}
  );

  span {
    margin-top: 2px;
    font-family: Roboto;
    font-size: 40px;
    color: #ffb;
    padding-left: 4px;
  }

`;

const bounce = keyframes`
  from, 20%, 53%, 80%, to {
    transform: translate3d(0,0,0);
  }

  40%, 43% {
    transform: translate3d(0, -30px, 0);
  }

  70% {
    transform: translate3d(0, -15px, 0);
  }

  90% {
    transform: translate3d(0,-4px,0);
  }
`

const pulseAnimationKeyframe = (color) => keyframes`
  to {
    fill-opacity: 0.85;
    fill: ${color};
  }
`;

const getAnimation = (color) => css`
  animation: ${bounce} 1s ease infinite;
`;

const PLAYER_HIGHLIGHT_COLOR = '#79C9FF';
const BANKER_HIGHLIGHT_COLOR = '#FF4851';
const TIE_HIGHLIGHT_COLOR = '#55fb57';
const SUPERSIX_HIGHTLIGHT_COLOR = '#B6C2DA';
const playerAnimation = getAnimation(PLAYER_HIGHLIGHT_COLOR);
const bankerAnimation = getAnimation(BANKER_HIGHLIGHT_COLOR);
const tieAnimation = getAnimation(TIE_HIGHLIGHT_COLOR);
const suitedTieAnimation = getAnimation(TIE_HIGHLIGHT_COLOR);
const superSixAnimation = getAnimation(SUPERSIX_HIGHTLIGHT_COLOR);


export const bankerPulseAnimation = css`
      ${bankerAnimation};
`;

export const playerPulseAnimation = css`
      ${playerAnimation};
`;






export const TableBg = styled.div`
  grid-column: 1 / -1;
  grid-row: 1 / -1;

  width: 100%;
  height: 100%;
`;


export const AllInBtn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;

  position: absolute;
  width: 200px;
  height: 60px;
  left: 18px;
  top: 1080px;

  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.94) 0%,
      rgba(255, 255, 255, 0.24) 52.08%,
      rgba(255, 255, 255, 0) 52.09%,
      rgba(255, 255, 255, 0.29) 100%
    ),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.4) 0%,
      rgba(255, 255, 255, 0) 51.56%
    ),
    #00c700;
  background-blend-mode: soft-light, normal, normal;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.3),
    inset 0px -2px 6px rgba(44, 0, 0, 0.05);
  border-radius: 32px;
`;

export const FoldBtn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;

  position: absolute;
  width: 200px;
  height: 60px;
  left: 320px;
  top: 1080px;

  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.94) 0%,
      rgba(255, 255, 255, 0.24) 52.08%,
      rgba(255, 255, 255, 0) 52.09%,
      rgba(255, 255, 255, 0.29) 100%
    ),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.4) 0%,
      rgba(255, 255, 255, 0) 51.56%
    ),
    #cf3c3c;
  background-blend-mode: soft-light, normal, normal;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.3),
    inset 0px -2px 6px rgba(44, 0, 0, 0.05);
  border-radius: 32px;
`;


export const CheckBtn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;

  position: absolute;
  width: 200px;
  height: 60px;
  left: 1170px;
  top: 1080px;


  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.94) 0%,
      rgba(255, 255, 255, 0.24) 52.08%,
      rgba(255, 255, 255, 0) 52.09%,
      rgba(255, 255, 255, 0.29) 100%
    ),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.4) 0%,
      rgba(255, 255, 255, 0) 51.56%
    ),
    #42c740;
  background-blend-mode: soft-light, normal, normal;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.3),
    inset 0px -2px 6px rgba(44, 0, 0, 0.05);
  border-radius: 32px;
`;

export const RaiseBtn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;

  position: absolute;
  width: 200px;
  height: 60px;
  left: 860px;
  top: 1080px;

  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.94) 0%,
      rgba(255, 255, 255, 0.24) 52.08%,
      rgba(255, 255, 255, 0) 52.09%,
      rgba(255, 255, 255, 0.29) 100%
    ),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.4) 0%,
      rgba(255, 255, 255, 0) 51.56%
    ),
    #cf683c;
  background-blend-mode: soft-light, normal, normal;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.3),
    inset 0px -2px 6px rgba(44, 0, 0, 0.05);
  border-radius: 32px;
`;



export const BetBtn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;

  position: absolute;
  width: 200px;
  height: 60px;
  left: 860px;
  top: 1080px;

  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.94) 0%,
      rgba(255, 255, 255, 0.24) 52.08%,
      rgba(255, 255, 255, 0) 52.09%,
      rgba(255, 255, 255, 0.29) 100%
    ),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.4) 0%,
      rgba(255, 255, 255, 0) 51.56%
    ),
    #42c740;
  background-blend-mode: soft-light, normal, normal;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.3),
    inset 0px -2px 6px rgba(44, 0, 0, 0.05);
  border-radius: 32px;
`;

export const CallBtn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;

  position: absolute;
  width: 200px;
  height: 60px;
  left: 1170px;
  top: 1080px;

  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.94) 0%,
      rgba(255, 255, 255, 0.24) 52.08%,
      rgba(255, 255, 255, 0) 52.09%,
      rgba(255, 255, 255, 0.29) 100%
    ),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.4) 0%,
      rgba(255, 255, 255, 0) 51.56%
    ),
    #42c740;
  background-blend-mode: soft-light, normal, normal;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.3),
    inset 0px -2px 6px rgba(44, 0, 0, 0.05);
  border-radius: 32px;
`;

export const BtnTxtAmount = styled.span`
  width: 100px;
  height: 33px;

  font-family: "Acme";
  font-style: normal;
  font-weight: 400;
  font-size: 24px;
  line-height: 110%;
  /* identical to box height, or 33px */

  text-align: center;

  color: #ffffff;

  /* Inside auto layout */

  flex: none;
  order: 1;
  flex-grow: 0;
`;


export const BtnTxt = styled.span`
  width: 75px;
  height: 25px;

  font-family: "Acme";
  font-style: normal;
  font-weight: 400;
  font-size: 28px;
  line-height: 43px;
  /* identical to box height */

  display: flex;
  align-items: center;
  text-align: center;

  color: #161313;

  /* Inside auto layout */

  flex: none;
  order: 0;
  flex-grow: 0;
`;



export const RaiseSliderArea = styled.div`
grid-row: 22 / 23;
grid-column: 21 / 29;
`


export const BetSliderArea = styled.div`
grid-row: 22 / 23;
grid-column: 21 / 29;

${'' /* border: 1px solid #456; */}

`