import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { DAY_HEIGHT, MARGIN, SHOW_MORE_ROUNDS_HEIGHT, TINTS } from '../../../../constants/history';
import { baseStyles } from '../style';
import { theme } from '../../../../theme';
const {
  tints,
  palette
} = theme;
export const Section = /*#__PURE__*/styled("section", {
  target: "ev7ft080"
})("background:transparent;", baseStyles, ";");
export const expandedSection = /*#__PURE__*/css(":not(:first-of-type){margin-top:", MARGIN * 2, "px;}");
export const Header = /*#__PURE__*/styled("header", {
  target: "ev7ft081"
})("background:rgba(255,255,255,", TINTS.ROW, ");height:", DAY_HEIGHT, "px;display:flex;flex-flow:row nowrap;align-items:center;justify-content:flex-start;position:relative;font-size:18px;cursor:pointer;");
export const mobileHeader = /*#__PURE__*/css("font-size:16px;@media all and (max-width:400px){font-size:14px;}");
export const Body = /*#__PURE__*/styled("ul", {
  target: "ev7ft082"
})("padding:0;margin:0;width:100%;");
export const Cell = /*#__PURE__*/styled("div", {
  target: "ev7ft083"
})("flex:auto;padding:0 7px;");
export const fixedWidth = /*#__PURE__*/css("flex:none;flex-grow:0;flex-shrink:0;");
export const squareCell = /*#__PURE__*/css("width:", DAY_HEIGHT, "px;", fixedWidth, ";display:flex;justify-content:center;align-items:center;padding:0;");
export const dayNumberCell = /*#__PURE__*/css("background:rgba(255,255,255,", TINTS.ROW, ");height:100%;font-weight:700;transition:background 0.27s linear;");
export const mobileDayNumberCell = /*#__PURE__*/css("background:rgba(0,0,0,0.87);");
export const expandedDayNumberCell = /*#__PURE__*/css("background:#2e52c9;");
export const monthCell = /*#__PURE__*/css();
export const dayCell = /*#__PURE__*/css("opacity:0.23;font-size:14px;");
export const mobileDayCell = /*#__PURE__*/css("font-size:12px;@media all and (max-width:400px){font-size:10px;}");
export const iconCell = /*#__PURE__*/css("cursor:pointer;svg{color:#fff !important;fill:#fff !important;}");
export const Spacer = /*#__PURE__*/styled("span", {
  target: "ev7ft084"
})("flex:auto;height:100%;");
export const ShowMoreRoundsBtn = /*#__PURE__*/styled("div", {
  target: "ev7ft085"
})("pointer-events:all;user-select:none;width:100%;height:", SHOW_MORE_ROUNDS_HEIGHT, "px;color:", palette.foreground, ";font-size:14px;border-radius:34px;background-color:transparent;border:1px solid #4e4e4e;text-transform:uppercase;text-align:center;vertical-align:middle;line-height:", SHOW_MORE_ROUNDS_HEIGHT, "px;margin-top:4px;transition:background 0.14s linear;display:flex;align-items:center;justify-content:center;cursor:pointer;:hover{background-color:rgba(0,0,0,", tints.darker, ");}");
export const loadingMoreRoundsStyle = /*#__PURE__*/css("cursor:default;:hover{background-color:transparent;};");