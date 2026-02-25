import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { theme } from '../../../../../../theme';
import { COLORS, FONT } from './constants';
const {
  typography
} = theme;
export const flexCenter = /*#__PURE__*/css("justify-content:center;align-items:center;");
const fontStyles = /*#__PURE__*/css("font-family:", typography.font, ",sans-serif;font-style:normal;font-stretch:normal;line-height:normal;letter-spacing:normal;font-weight:bold;font-size:", FONT.SIZE, ";");
export const redCellClassName = /*#__PURE__*/css("color:", COLORS.FG_RED, ";:hover{background:", COLORS.BG_RED, ";}");
export const blackCellClassName = /*#__PURE__*/css("color:", COLORS.FG_BLACK, ";:hover{background:", COLORS.BG_BLACK, ";}");
export const greenCellClassName = /*#__PURE__*/css("color:", COLORS.FG_GREEN, ";:hover{background:", COLORS.BG_GREEN, ";}");
export const activeClassName = /*#__PURE__*/css("color:", COLORS.FG_HOVER, ";");
export const disabledClassName = /*#__PURE__*/css("pointer-events:none;");
export const Container = /*#__PURE__*/styled("div", {
  target: "e863rjt0"
})(fontStyles, ";display:flex;", flexCenter, ";text-align:center;white-space:nowrap;padding:4px;cursor:pointer;user-select:none;flex-shrink:0;border:1px solid ", COLORS.BORDER, ";background:transparent;:hover{color:", COLORS.FG_HOVER, ";}");