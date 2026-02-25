import styled from '@emotion/styled';
import { css, } from '@emotion/css';
import { theme, } from '../../../tykhe/bootstrap';
import tinyColor from 'tinycolor2';

import { UI_CONFIG, } from '../../uiConfig';

const {
  COLORS: { PLAYER_COLOR, BANKER_COLOR, },
} = UI_CONFIG;

const { palette, tints, } = theme;

const BORDER_COLOR = tinyColor(palette.foreground)
  .setAlpha(tints.darker)
  .toString();

const PLAYER_BACKGROUND_COLOR = tinyColor(PLAYER_COLOR)
  .setAlpha(0.8)
  .toString();

const BANKER_BACKGROUND_COLOR = tinyColor(BANKER_COLOR)
  .setAlpha(0.8)
  .toString();

export const Container = styled.div`
  height: 100%;
  border: 1px solid ${BORDER_COLOR};
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-flow: column;
  flex: 1;
`;

export const Column = styled.div`
  display: grid;
  grid-template-rows: repeat(4, 1fr);
  cursor: pointer;
`;

export const GridItem = styled.div`
  font-size: 13px;
  color: ${palette.primaryContrast};
  align-self: center;
  justify-self: center;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}
`;

const previewButton = css`
  width: calc(100% + 1px);
  height: 100%;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const svgScaleClassName = css`
  svg {
    width: auto;
    height: 100%;
    transform: scale(2);
  }
`;

export const PlayerPreviewButton = styled.div`
width: calc(100% + 1px);
height: 100%;
color: #fff;
display: flex;
align-items: center;
justify-content: center;
  background: ${PLAYER_BACKGROUND_COLOR};
  border: 3px solid ${PLAYER_COLOR};
  left: -1px;
  top: -1px;
  position: relative;
  cursor: pointer;
  svg {
    width: auto;
    height: 100%;
    transform: scale(2);
  }
`;

export const BankerPreviewButton = styled.div`
width: calc(100% + 1px);
height: 100%;
color: #fff;
display: flex;
align-items: center;
justify-content: center;
  background: ${BANKER_BACKGROUND_COLOR};
  border: 3px solid ${BANKER_COLOR};
  top: -1px;
  position: relative;
  cursor: pointer;
  svg {
    width: auto;
    height: 100%;
    transform: scale(2);
  }
`;
