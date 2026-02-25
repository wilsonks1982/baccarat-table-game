import styled, { css } from 'react-emotion';
import { theme } from '../../../../../theme';
const {
  palette,
  tints
} = theme;
export const Container = /*#__PURE__*/styled("div", {
  target: "ein56dl0"
})("height:100%;position:relative;table{width:100%;thead{background-color:rgba(0,0,0,", tints.secondary, ");}tbody{tr td:first-child{display:flex;flex-direction:column;height:inherit;justify-content:center;span:nth-of-type(2){font-size:9px;margin-top:2px;}}tr:last-child{background-color:rgba(0,0,0,", tints.secondary, ");}}tr:last-of-type{td:first-child{color:", palette.primaryContrast, ";display:table-cell;}}td:not(:first-child){white-space:nowrap;}}");
export const Header = /*#__PURE__*/styled("div", {
  target: "ein56dl1"
})("width:100%;height:90px;padding:4px 0;position:relative;display:flex;justify-content:space-between;");
export const DiceDisplay = /*#__PURE__*/styled("div", {
  target: "ein56dl2"
})("display:flex;flex-flow:row;justify-content:center;align-items:center;width:100%;");
export const DiceWrapper = /*#__PURE__*/styled("span", {
  target: "ein56dl3"
})("height:100%;padding:0 5px;");
export const Section = /*#__PURE__*/styled("div", {
  target: "ein56dl4"
})("position:relative;background:rgba(255,255,255,0.07);flex:auto;height:100%;display:inline-flex;flex-flow:column;justify-content:center;align-items:center;padding:0 16px;");
export const DiceResult = /*#__PURE__*/styled("span", {
  target: "ein56dl5"
})("margin:0 auto;font-size:15px;line-height:21px;font-weight:900;text-align:center;text-transform:uppercase;color:", palette.primaryContrast, ";");
export const Spacer = /*#__PURE__*/styled("span", {
  target: "ein56dl6"
})("width:4px;height:8px;flex:none;");
export const winMultiplierClassName = /*#__PURE__*/css("color:", palette.highlight, ";");
export const diceSVGClassName = /*#__PURE__*/css("circle{fill:#FEF2DA;}rect{fill:#D2413C;}");