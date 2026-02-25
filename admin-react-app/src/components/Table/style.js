import styled from "@emotion/styled";

import potImage from "../../assets/images/pot.png";
import potMeterImage from "../../assets/images/mainPotMeter.png";

export const TableLimitsText = styled.span`
height: 50px;
grid-row: 1 / 2;
grid-column: 6 / 16;

font-family: Croissant One;
font-weight: Regular;
font-size: 30px;
line-height: 150%;
opacity: 1;
color: fuchsia;
text-align: center;
z-index: 110;
`;

export const GameTypeText = styled.span`
height: 50px;
grid-row: 1 / 2;
grid-column: 17 / 23;

font-family: Croissant One;
font-weight: Regular;
font-size: 30px;
line-height: 150%;
opacity: 1;
color: fuchsia;
text-align: center;
z-index: 110;
`;

export const RakeText = styled.span`
height: 50px;
grid-row: 1 / 2;
grid-column: 24 / 30;

font-family: Croissant One;
font-weight: Regular;
font-size: 30px;
line-height: 150%;
opacity: 1;
color: fuchsia;
text-align: center;
z-index: 110;
`;

export const GameIdText = styled.span`
height: 50px;
grid-row: 1 / 2;
grid-column: 31 / 38;

font-family: Croissant One;
font-weight: Regular;
font-size: 30px;
line-height: 150%;
opacity: 1;
color: fuchsia;
text-align: center;
z-index: 110;
`

export const ElectionBtn = styled.div`
display: flex;
flex-direction: column;
align-items: center;
padding: 8px 16px;

position: absolute;
width: 200px;
height: 60px;
left: 1690px;
top: 70px;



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



export const NewGameBtn = styled.div`
display: flex;
flex-direction: column;
align-items: center;
padding: 8px 16px;

position: absolute;
width: 200px;
height: 120px;
left: 1690px;
top: 1040px;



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


export const DrawCardBtn = styled.div`
display: flex;
flex-direction: column;
align-items: center;
padding: 8px 16px;

position: absolute;
width: 200px;
height: 120px;
left: 1690px;
top: 1040px;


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



export const SkipElectionBtn = styled.div`
display: flex;
flex-direction: column;
align-items: center;
padding: 8px 16px;

position: absolute;
width: 200px;
height: 120px;

left: 1690px;
top: 1040px;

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

export const ReElectionBtn = styled.div`
display: flex;
flex-direction: column;
align-items: center;
padding: 8px 16px;

position: absolute;
width: 200px;
height: 60px;
left: 1690px;
top: 190px;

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
  #4066c7;
background-blend-mode: soft-light, normal, normal;
box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.3),
  inset 0px -2px 6px rgba(44, 0, 0, 0.05);
border-radius: 32px;
`;


export const CashInBtn = styled.div`
display: flex;
flex-direction: column;
align-items: center;
padding: 8px 16px;

position: absolute;
width: 200px;
height: 60px;
left: 48px;
top: 1100px;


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

export const CashOutBtn = styled.div`
display: flex;
flex-direction: column;
align-items: center;
padding: 8px 16px;

position: absolute;
width: 200px;
height: 60px;
left: 48px;
top: 970px;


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


export const CancelGameBtn = styled.div`
display: flex;
flex-direction: column;
align-items: center;
padding: 8px 16px;

position: absolute;
width: 200px;
height: 60px;
left: 1690px;
top: 70px;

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

export const ContinueBtn = styled.div`
display: flex;
flex-direction: column;
align-items: center;
padding: 8px 16px;

position: absolute;
width: 200px;
height: 60px;
left: 1690px;
top: 1110px;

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


export const BtnTxt = styled.span`
width: 170px;
height: 25px;

font-family: fantacy;
font-style: normal;
font-weight: 400;
font-size: 28px;
line-height: 43px;
/* identical to box height */

display: flex;
align-items: center;
text-align: center;

color: darkgreen;

/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 0;
`;

export const ElectionText = styled.span`
width: 170px;
height: 55px;

font-family: fantasy;
font-style: normal;
font-weight: 400;
font-size: 28px;
line-height: 43px;
/* identical to box height */

display: flex;
align-items: center;
text-align: center;

color: darkgreen;

/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 0;
`;

export const SkipElectionText = styled.span`
width: 170px;
height: 95px;

font-family: fantasy;
font-style: normal;
font-weight: 400;
font-size: 28px;
line-height: 43px;
/* identical to box height */

display: flex;
align-items: center;
text-align: center;

color: darkgreen;

/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 0;
`;


export const CancelGameText = styled.span`
width: 170px;
height: 55px;

font-family: fantasy;
font-style: normal;
font-weight: 400;
font-size: 28px;
line-height: 43px;
/* identical to box height */

display: flex;
align-items: center;
text-align: center;

color: darkred;

/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 0;
`;


export const NewGameText = styled.span`
width: 170px;
height: 55px;

font-family: fantasy;
font-style: normal;
font-weight: 400;
font-size: 28px;
line-height: 43px;
/* identical to box height */

display: flex;
align-items: center;
text-align: center;

color: darkgreen;

/* Inside auto layout */

flex: none;
order: 0;
flex-grow: 0;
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











export const GameMessage = styled.div`
grid-row: 21 / 22;
grid-column: 8 / 40;

font-style: normal;
font-weight: 400;
font-size: 36px;
line-height: 320%;
z-index: 110;

text-align: center;

color: cyan;
`;

export const TableHeader = styled.div`
position: absolute;
left: 41.51%;
right: 39.17%;
top: 0.37%;
bottom: 93.89%;

font-family: "Euphoria Script";
font-style: normal;
font-weight: 400;
font-size: 56px;
line-height: 110%;
/* identical to box height, or 62px */

text-align: center;

color: #ff36;

text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25);
`;

export const MainPotImage = styled.div`
width: 85px;
height: 85px;
grid-row: 8 / 10;
grid-column: 20 / 22;
z-index: 120;

background: url(${potImage});
background-repeat: no-repeat;
background-position: center center;
background-size: cover;
`;

export const MainPotMeterImage = styled.div`
width: 195px;
height: 50px;
grid-row: 17 / 18;
grid-column: 19 / 23;

background: url(${potMeterImage});
background-repeat: no-repeat;
background-position: center center;
background-size: cover;
z-index: 110;
`;

export const MainPotMeter = styled.span`
width: 195px;
height: 50px;
grid-row: 10 / 11;
grid-column: 19 / 23;

font-family: Croissant One;
font-weight: Regular;
font-size: 30px;
line-height: 200%;
opacity: 1;
color: rgba(255, 255, 255, 1);
text-align: center;
z-index: 110;
`;

export const WagerMeter = styled.span`
width: 195px;
height: 50px;
grid-row: 17 / 18;
grid-column: 19 / 23;

font-family: Croissant One;
font-weight: Regular;
font-size: 30px;
line-height: 200%;
opacity: 1;
color: rgba(255, 255, 255, 1);
text-align: center;
z-index: 110;
`;



export const FlopCard1 = styled.div`
box-sizing: border-box;

position: absolute;
width: 80px;
height: 120px;
left: 452px;
top: 530px;

border: 1px solid #456;
`;

export const FlopCard2 = styled.div`
box-sizing: border-box;

position: absolute;
width: 80px;
height: 120px;
left: 572px;
top: 530px;

border: 1px solid #456;
`;

export const FlopCard3 = styled.div`
box-sizing: border-box;

position: absolute;
width: 80px;
height: 120px;
left: 692px;
top: 530px;

border: 1px solid #456;
`;

export const TurnCard = styled.div`
box-sizing: border-box;

position: absolute;
width: 80px;
height: 120px;
left: 842px;
top: 530px;

border: 1px solid #456;
`;

export const RiverCard = styled.div`
box-sizing: border-box;

position: absolute;
width: 80px;
height: 120px;
left: 992px;
top: 530px;

border: 1px solid #456;
`;



