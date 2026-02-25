import styled  from '@emotion/styled';
import { css, } from '@emotion/css';

const mainBetsLabel = css`
  text-transform: uppercase;
  font-weight: bold;
`;

export const mainBetsLabelClassName = css`
  ${mainBetsLabel};
  font-size: 12px;
`;

// player and banker labels on wide grid layout when it displays suited tie, too
export const stwMainBetsLabelClassName = css`
  ${mainBetsLabel};
  font-size: 15px;
`;

// tie and suited tie labels on wide grid layout
export const wTieBetsLabelClassName = css`
  ${mainBetsLabel};
  font-size: 13px;
  text-align: center;
`;

const dragonBonus = css`
  font-size: 12px;

  span {
    display: flex;
    align-items: center;
    font-weight: 700;
  }
`;

export const dragonBonusBanker = css`
  ${dragonBonus};

  span {
    justify-content: flex-end;
    margin-right: 10px;
  }
`;
export const dragonBonusPlayer = css`
  ${dragonBonus};

  span {
    justify-content: flex-start;
    margin-left: 10px;
  }
`;

export const sideBetsLabelClassName = css`
  text-align: center;
  color: #dbdbdb;
  font-size: 10px;

  span {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export const mobileWinningTotals = css`
  font-size: 11px;
`;

export const portraitSideBets = css`
  font-size: 12px;
`;

export const pairBetsLabelClassName = css`
  color: #fff;
  white-space: normal;
`;

export const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-flow: column nowrap;
  transition: 0.16s transform linear;
  transform-style: preserve-3d;
`;
