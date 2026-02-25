import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { theme, } from '../../../tykhe/bootstrap';
import { SIZES, } from './constants';
import { fadeInAnimation, } from '../../styles';

const { palette, typography, } = theme;

const TRANSITION_TIME = 0.2;

export const flexCenter = css`
  justify-content: center;
  align-items: center;
`;

export const singleLine = css`
  white-space: nowrap;
  text-overflow: ellipsis;
`;

export const disableTextSelection = css`
  user-select: none;
`;

const fontStyles = css`
  font-family: ${typography.font}, sans-serif;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  font-size: ${SIZES.LABEL_SIZE}px;
  font-weight: 900;
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.6);
`;

const neighbourNumberStyle = css`
  position: relative;
  display: flex;
  ${flexCenter};
  width: 74px;
  height: 74px;
  border-radius: 8px;
  font-size: 20px;
  font-weight: bold;
  z-index: 0;
`;

export const Container = styled.div`
  ${fontStyles};
  color: ${palette.primaryContrast};
  display: flex;
  flex-flow: column nowrap;
  white-space: nowrap;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  width: ${SIZES.DESKTOP_WIDTH};
  padding-top: 20px;
  padding-bottom: 20px;
  border-radius: 8px;
  animation: ${fadeInAnimation} ${TRANSITION_TIME}s linear;
`;

export const mobileContainerStyle = css`
  position: absolute;
  top: 0;
  left: 0;
  padding: 0;
  height: 100%;
  width: ${SIZES.MOBILE_WIDTH};
  z-index: 2;

  @media (orientation: portrait) {
    justify-content: flex-start;
    padding-top: 20px;
  }
`;

export const ResultTitle = styled.div`
  width: auto;
  margin-bottom: 10px;
  text-align: center;
  text-transform: uppercase;
`;

export const mobileResultTitleStyle = css`
  margin-bottom: 8px;
`;

export const CenterWrapper = styled.div`
  display: flex;
  flex-flow: row nowrap;
  flex-shrink: 0;
`;

export const WinMessage = styled.div`
  width: auto;
  font-size: 20px;
  display: flex;
  flex-flow: column nowrap;
  align-items: center;
  text-align: center;
  margin-top: 10px;
  text-transform: uppercase;
  flex-shrink: 0;
`;

export const StyledAmount = styled.div`
  ${singleLine};
  font-size: ${SIZES.VALUE_SIZE}px;
`;

export const TipButton = styled.div`
  display: flex;
  ${flexCenter};
  text-align: center;
  ${fontStyles};
  ${disableTextSelection};
  font-size: ${SIZES.TIP_LABEL_SIZE}px;
  font-weight: bold;
  cursor: pointer;
  border-radius: 6pt;
  padding: 4px 20px;
  text-transform: none;
  margin-top: 10px;
  pointer-events: all;

  background: ${palette.highlight};
  color: #fff;
`;

export const LeftSideNumber = styled.span`
  ${neighbourNumberStyle};
  transform: skewY(-5deg) rotateX(20deg) translateX(10px) translateY(40px);

  > span {
    transform: skewY(5deg) rotateX(-20deg);
  }
`;

export const WinNumber = styled.span`
  position: relative;
  transform: translateY(-1%) translateZ(30px);
  z-index: 5;
  display: flex;
  ${flexCenter};
  border-radius: 22px;
  font-size: 40px;
  font-weight: bold;
  width: 110px;
  height: 110px;
`;

export const RightSideNumber = styled.span`
  ${neighbourNumberStyle};
  transform: skewY(5deg) rotateX(20deg) translateX(-10px) translateY(40px);

  > span {
    transform: skewY(-5deg) rotateX(-20deg);
  }
`;
