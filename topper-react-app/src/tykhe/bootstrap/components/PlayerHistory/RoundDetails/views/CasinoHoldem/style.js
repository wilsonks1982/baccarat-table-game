import styled from '@emotion/styled';
import { theme } from '../../../../../theme';
const {
  palette,
  tints
} = theme;
export const Container = /*#__PURE__*/styled("div", {
  target: "ewsht0d0"
})("height:100%;position:relative;table{width:100%;thead{background-color:rgba(0,0,0,", tints.secondary, ");}tbody{tr:last-child{background-color:rgba(0,0,0,", tints.secondary, ");}}td:not(:first-child){white-space:nowrap;}}");
export const Header = /*#__PURE__*/styled("div", {
  target: "ewsht0d1"
})("width:100%;height:90px;padding:4px 0;position:relative;display:flex;justify-content:space-between;");
export const CardsDisplay = /*#__PURE__*/styled("div", {
  target: "ewsht0d2"
})("display:flex;flex-flow:row;justify-content:center;align-items:center;height:50%;width:100%;");
export const Cards = /*#__PURE__*/styled("svg", {
  target: "ewsht0d3"
})("flex:none;height:100%;width:100%;");
export const CardHandValue = /*#__PURE__*/styled("span", {
  target: "ewsht0d4"
})("font-size:10px;line-height:11px;height:11px;color:", palette.highlight, ";");
export const CardHand = /*#__PURE__*/styled("span", {
  target: "ewsht0d5"
})("font-size:10px;line-height:11px;color:", palette.primaryContrast, ";margin-top:4px;");
export const Section = /*#__PURE__*/styled("div", {
  target: "ewsht0d6"
})("position:relative;background:rgba(255,255,255,0.07);height:100%;display:inline-flex;flex-flow:column;justify-content:center;align-items:center;padding:0 16px;width:24.5%;&:nth-of-type(2){width:49.5%;}");
export const WinnerFrame = /*#__PURE__*/styled("span", {
  target: "ewsht0d7"
})("position:absolute;width:auto;height:auto;top:4px;left:4px;bottom:4px;right:4px;border:1px solid ", palette.highlight, ";");