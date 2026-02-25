import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import { hex2rgba } from "../../../tykhe/utils";
import tinycolor from 'tinycolor2';


import { theme } from "../../../tykhe/bootstrap";
const { palette } = theme;

import bgImage from '../../assets/images/Background.png'
import gameNameImg from '../../assets/images/BaccaratGameName.png'
import goldenBorderImg from '../../assets/images/BigScreenBorder1920x1080.png'


import minImage from '../../assets/images/min.png'
import maxImage from '../../assets/images/max.png'
import tableImage from '../../assets/images/table.png'

import { UI_CONFIG } from "../../uiConfig";

const {
  COLORS: { PLAYER_COLOR, BANKER_COLOR },
} = UI_CONFIG;


const TRANSITION_TIME = 0.2;

export const fadeInAnimation = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

export const Container = styled.div`
  height: 100%;
  width: 100%;
  position: relative;
  overflow:hidden;

  background-color: #2596be;
  background-image: url(${bgImage});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;
`;

export const ContainerGoldenBorder = styled.div`
  position: absolute;
  margin-left: 0px;
  margin-top: 0px;
  width: 100%;
  height: 100%;
  scale: 1;

  background-image: url(${goldenBorderImg});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;
`

export const GameHeader = styled.div`
    position: absolute;
    top: 3%;
    left: 61%;
    width: 539px;
    height: 62px;
    scale: 1.2;

    background-image: url(${gameNameImg});
    background-repeat: no-repeat;
    background-size: cover;
    background-position: top;
`

export const LogoContainer = styled.div`
  position: absolute;
    top: 43px;
    left: 42%;
    width: 12%;
    height: 19%;
`

export const LogoContainerLeft = styled.div`
  position: absolute;
  top: -6px;
  left: 50%;
  width: 12%;
  height: 19%;
`
export const LogoContainerRight = styled.div`
  position: absolute;
  top: -6px;
  left: 92%;
  width: 12%;
  height: 19%;
`
export const TableLimitsContainer = styled.div`
  position: relative;
  top: 14px;
  left: calc(3% + 14px);
  width: 38%;
  height: 19%;
`

export const StatusContainer = styled.div`
  position: absolute;
  width: 400px;
  top: 15%;
  margin: 0 70%;
`

export const StatusTitle = styled.div`
  width: auto;
  margin-bottom: 10px;
  text-align: right;
  text-transform: uppercase;
  font-size: 40px;
`;

export const MinContainer = styled.div`
  position: absolute;
  font-size: 40px;
  width: 200px;
  height: 49px;
  top: 1%;
  left: 0%;
  margin: 0 auto;

  background-image: url(${minImage});
  background-repeat: no-repeat;
  background-size: contain;

`

export const MaxContainer = styled.div`
  position: absolute;
  font-size: 40px;
  width: 200px;
  height: 49px;
  top: 5%;
  left: 0%;
  margin: 0 auto;
  margin-left: 5px;

  background-image: url(${maxImage});
  background-repeat: no-repeat;
  background-size: contain;

`
export const MinAmountContainer = styled.div`
  position: absolute;
  font-size: 36px;
  width: 200px;
  height: 49px;
  top: 1%;
  left: 6%;
  margin: 0 auto;
  line-height: 140%;


`

export const MaxAmountContainer = styled.div`
  position: absolute;
  font-size: 36px;
  width: 200px;
  height: 49px;
  top: 5%;
  left: 6%;
  margin: 0 auto;
  line-height: 140%;


`

export const TableNameContainer = styled.div`
position: absolute;
    font-size: 30px;
    width: 200px;
    height: 43px;
    top: 1%;
    left: 1%;
    margin: 0px auto;
    color: darkgoldenrod;

`

export const TableNameStrContainer = styled.div`
  position: absolute;
  font-size: 25px;
  top: 1.5%;
  left: 91%;
  margin: 0 auto;
  line-height: 182%;


`
export const TableLimitText = styled.div`
  width: auto;
  margin-bottom: 10px;
  text-align: left;
  text-transform: uppercase;
  color: antiquewhite;
`;

export const StatisticsContainer = styled.div`
  position: absolute;
  width: 41.7%;
  height: 17.2%;
  top: 36.7%;
  left: 51.6%;
  background-color: #fff;

  margin-right: 14px;
`;


export const BeadRoadBgContainer = styled.div`
  position: absolute;
  width: 50.6%;
  height: 33.22%;

  top: 20.7%;
  left: 0;
  margin-left: 14px;

  display: grid;
  grid-template-columns: repeat(16, 1fr);
  grid-template-rows: repeat(6, 1fr);
  gap: 1px 1px;


`;

export const BeadRoadContainer = styled.div`
  position: absolute;
  width:  50%;
  height: 35.22%;

  top: 19.7%;
  left: 0;
  margin-left: 14px;

  display: flex;
  transition: all 0.2s linear;
  cursor: zoom-in;

  > svg {
    width: auto;
    height: 100%;
  }

`;

export const BigRoadBgContainer = styled.div`
  position: absolute;
  width: calc(100% - 28px);
  height: 29.2%;
  top: 54.4%;
  margin-bottom: 4px;

  display: grid;
  grid-template-columns: repeat(36, 1fr);
  grid-template-rows: repeat(6, 1fr);
  gap: 1px;

  margin-left: 14px;
  margin-right: 14px;

`

export const BigRoadContainer = styled.div`
  position: absolute;
  width: calc(100% - 28px);
  height: 30%;
  overflow: hidden;
  display: flex;
  transition: all 0.2s linear;
  cursor: zoom-in;

  > svg {
    width: auto;
    height: 100%;
  }

  top: 54%;
  flex: none;
  margin-bottom: 4px;


  margin-left: 14px;
  margin-right: 14px;

`;






export const BigEyeRoadBgContainer = styled.div`
  position: absolute;
  width: calc(33.33% - 14px);
  height: 14.2%;
  top: 84.4%;
  margin-bottom: 4px;

  display: grid;
  grid-template-columns: repeat(24, 1fr);
  grid-template-rows: repeat(6, 1fr);
  gap: 1px;

  margin-left: 14px;
  
`;


export const BigEyeRoadContainer = styled.div`
  position: absolute;
  width: calc(33.33% - 14px);
  height: 15%;
  overflow: hidden;
  display: flex;
  transition: all 0.2s linear;
  cursor: zoom-in;

  > svg {
    width: auto;
    height: 100%;
  }

  top: 84%;
  flex: none;
  margin-bottom: 4px;
  margin-left: 14px;

`;



export const SmallRoadBgContainer = styled.div`
  position: absolute;
  width: calc(33.33% - 14px);
  height: 14.2%;
  top: 84.4%;
  left: 33.33%;
  margin-bottom: 4px;

  display: grid;
  grid-template-columns: repeat(24, 1fr);
  grid-template-rows: repeat(6, 1fr);
  gap: 1px;

  margin-left: 7px;
`;

export const CockroachRoadBgContainer = styled.div`
  position: absolute;
  width: calc(33.33% - 14px);
  height: 14.2%;
  top: 84.4%;
  left: 66.66%;
  margin-bottom: 4px;

  display: grid;
  grid-template-columns: repeat(24, 1fr);
  grid-template-rows: repeat(6, 1fr);
  gap: 1px;

  margin-right: 14px;
`;







export const SmallRoadContainer = styled.div`
  position: absolute;
  width: calc(33.33% - 14px);
  height: 15%;
  overflow: hidden;
  display: flex;
  transition: all 0.2s linear;
  cursor: zoom-in;

  > svg {
    width: auto;
    height: 100%;
  }

  top: 84%;
  left: 33.33%;
  flex: none;
  margin-bottom: 4px;
  margin-left: 7px;

`;


export const CockroachRoadContainer = styled.div`
  position: absolute;
  width: calc(33.33% - 14px);
  height: 15%;
  overflow: hidden;
  display: flex;
  transition: all 0.2s linear;
  cursor: zoom-in;

  > svg {
    width: auto;
    height: 100%;
  }

  top: 84%;
  left: 66.66%;
  flex: none;
  margin-bottom: 4px;
  margin-right: 14px;


`;



export const RoadPreviewContainer = styled.div`
  position: absolute;
  width: 5.4%;
  height: 17.2%;
  top: 36.6%;
  right: 1%;
  background-color: #fff;

`;

export const StatsContainer = styled.div`
  position: absolute;
  width: 7%;
  height: 22%;

  top: 60%;
  left: 43.33%;
  margin-bottom: 4px;
  background-color: #fff;

`;



export const PlayerHandsContainer = styled.div`
  position: absolute;
  width: 15%;
  height: 13%;
  top: 15%;
  left: 58%;
  margin-right: 14px;
`

export const BankerHandsContainer = styled.div`
  position: absolute;
  width: 15%;
  height: 13%;

  top: 15%;
  left: 77%;

  margin-right: 14px;
`

export const PlayerHandsHandsFlex = styled.div`
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 1;
    transition: opacity 0.27s linear 0s;
    perspective: 1000px;
    padding: 2px 0px;
    flex-flow: column nowrap;
`

export const BankerHandsHandsFlex = styled.div`
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 1;
    transition: opacity 0.27s linear 0s;
    perspective: 1000px;
    padding: 2px 0px;
    flex-flow: column nowrap;
`

export const ResultMessageContainer = styled.div`
  position: absolute;
  top: 53%;
  left: 38%;
  font-family: Roboto ,sans-serif;
  font-style:normal;
  font-stretch:normal;
  line-height:normal;
  letter-spacing:normal;
  font-size:16px !important;
  font-weight:900;
  text-shadow:0 0 1px rgba(0,0,0,0.6);

  color: ${palette.primaryContrast};
  display:flex;
  flex-flow:column nowrap;
  white-space:nowrap;
  justify-content:center;
  align-items:center;
  box-sizing:border-box;
  width: auto;
  padding-top:20px;
  padding-bottom:20px;
  animation: ${fadeInAnimation} ${TRANSITION_TIME}s linear;

`




const mainBetsLabel = css`
  text-transform: uppercase;
  font-weight: bold;
`;

export const mainBetsLabelClassName = css`
  text-transform: uppercase;
  font-weight: bold;
  font-size: 16px;
`;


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
  height: 33%;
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
  height: 33%;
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

