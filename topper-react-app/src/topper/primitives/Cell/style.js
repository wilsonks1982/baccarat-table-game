import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { theme, } from '../../../tykhe/bootstrap';
import { COLORS, FONT, } from './constants';

const { typography, } = theme;

export const flexCenter = css`
  justify-content: center;
  align-items: center;
`;

const fontStyles = css`
  font-family: ${typography.font}, sans-serif;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  font-weight: bold;
  font-size: ${FONT.SIZE};
`;

export const redCellClassName = css`
  color: ${COLORS.FG_RED};
  align-self: self-end;

  :hover {
    background: ${COLORS.BG_RED};
  }
`;

export const blackCellClassName = css`
  color: ${COLORS.FG_BLACK};
  align-self: self-start;

  :hover {
    background: ${COLORS.BG_BLACK};
  }
`;

export const greenCellClassName = css`
  color: ${COLORS.FG_GREEN};

  :hover {
    background: ${COLORS.BG_GREEN};
  }
`;

export const activeClassName = css`
  color: ${COLORS.FG_HOVER};
`;

export const disabledClassName = css`
  pointer-events: none;
`;

export const Container = styled.div`
  font-family: ${typography.font}, sans-serif;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  font-weight: bold;
  font-size: ${FONT.SIZE};
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  white-space: nowrap;
  padding: 4px;
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;
  border: 1px solid ${COLORS.BORDER};
  background: transparent;

  :hover {
    color: ${COLORS.FG_HOVER};
  }
`;
