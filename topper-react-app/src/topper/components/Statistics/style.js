import styled from '@emotion/styled';
import { css, } from '@emotion/css';
import { theme, } from '../../../tykhe/bootstrap';
import tinycolor from 'tinycolor2';

const { palette, } = theme;

const FOOTER_HEIGHT = 44;
const MOBILE_FOOTER_HEIGHT = 48;
const TEXT_COLOR = palette.primary;
const BORDER_COLOR = tinycolor(TEXT_COLOR)
  .lighten(70)
  .toString();
const MOBILE_BORDER_COLOR = tinycolor(palette.primary)
  .lighten(10)
  .toString();

const fontColor = css`
  color: ${MOBILE_BORDER_COLOR};
  td {
    span {
      color: ${palette.primaryContrast};
    }
  }
`;

const footerColor = css`
  color: ${palette.primaryContrast};
  border-color: ${MOBILE_BORDER_COLOR};
`;

export const Container = styled('div')`
  width: 100%;
  height: 100%;
  font-size: 24px;
  font-weight: 500;

  ${fontColor};

  footer {
    ${footerColor};
  }
`;

export const mobileContainerClassName = css`
  font-size: 13px;
  padding: 24px;

  ${fontColor};
  td {
    &:not(:first-child) {
      width: 32px !important;
      padding: 0;
    }

    &:last-child {
      width: 48px !important;
    }
  }
`;

export const Charts = styled('div')`
  display: flex;
  width: 100%;
  height: calc(100% - ${FOOTER_HEIGHT}px);
  position: relative;
  flex-flow: row;
`;

export const mobileChartsClassName = css`
  height: calc(100% - ${MOBILE_FOOTER_HEIGHT}px);
  @media (orientation: portrait) {
    flex-flow: column;
  }
`;

export const mobileNoSecondChartClassName = css`
  @media (orientation: portrait) {
    height: auto;

    > div > div:first-child {
      height: 100px;
    }
  }
`;

export const mobileChartClassName = css`
  @media (orientation: portrait) {
    flex: none;
    flex-flow: column;
    height: 50%;

    > div,
    > table {
      height: 50%;
      width: 100%;
    }

    > div:first-child {
      border: 1px solid;
      border-bottom: none;
    }
  }
`;

export const firstChartClassName = css``;

export const secondChartClassName = css`
  > div:first-child {
    border-left: none;
  }

  @media (orientation: portrait) {
    margin-top: -1px;
  }
`;

export const Footer = styled('footer')`
  display: flex;
  width: 100%;
  height: ${FOOTER_HEIGHT}px;
  justify-content: center;
  align-items: center;
  border: 1px solid ${BORDER_COLOR};
  border-top: none;
  color: ${TEXT_COLOR};
`;

export const mobileFooter = css`
  ${footerColor};
  height: ${MOBILE_FOOTER_HEIGHT}px;

  @media (orientation: portrait) {
    margin-top: -2px;
  }
`;
