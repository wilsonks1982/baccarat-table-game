import styled, { css } from 'react-emotion';
import { theme } from '../../../../../theme';
const {
  palette,
  tints
} = theme;
export const getOTTContainerClassName = highlightedRowNo => /*#__PURE__*/css("table > tbody > tr:nth-of-type(", highlightedRowNo, "):not(:last-of-type){text-transform:uppercase;color:", palette.primaryContrast, ";}");
export const Container = /*#__PURE__*/styled("div", {
  target: "e1e5d8200"
})("height:100%;position:relative;table{width:100%;thead{background-color:rgba(0,0,0,", tints.secondary, ");th:nth-child(1){width:40%;}th:nth-child(2){width:30%;}th:nth-child(3){width:30%;}}tbody{tr:last-child{background-color:rgba(0,0,0,", tints.secondary, ");}}td:not(:first-child){white-space:nowrap;}td:first-child{padding-right:0;}}");
export const mobileABContainerCSS = /*#__PURE__*/css("@media all and (orientation:landscape){table{font-size:13px;thead{th:nth-child(1){width:34%;}th:nth-child(2){width:33%;}th:nth-child(3){width:33%;}}tbody{}}");
export const OTTHeaderLabel = /*#__PURE__*/styled("div", {
  target: "e1e5d8201"
})("padding:16px 0 0 16px;");
export const Header = /*#__PURE__*/styled("div", {
  target: "e1e5d8202"
})("width:100%;height:90px;padding:4px 0;position:relative;display:flex;justify-content:space-between;");
export const Cards = /*#__PURE__*/styled("div", {
  target: "e1e5d8203"
})("display:flex;flex-flow:row nowrap;justify-content:center;align-items:center;height:80%;width:100%;");
export const Section = /*#__PURE__*/styled("div", {
  target: "e1e5d8204"
})("background:rgba(255,255,255,0.07);width:33.33%;height:100%;display:flex;flex-flow:column nowrap;justify-content:space-evenly;align-items:center;h3{margin:0;margin-top:4px;font-size:12px;font-weight:500;text-align:center;color:", palette.foreground, ";}h4{margin:0;margin-bottom:4px;font-size:10px;text-align:center;color:", palette.primaryContrast, ";}");
export const PlayerName = /*#__PURE__*/styled("h4", {
  target: "e1e5d8205"
})("font-weight:normal;");
export const abMainBet = /*#__PURE__*/css("text-transform:uppercase;");
export const multipliedWinAmount = /*#__PURE__*/css("color:#FFD8BF;");
export const BetMultiplier = /*#__PURE__*/styled("span", {
  target: "e1e5d8206"
})("border:1px solid rgba(255,255,255,0.2);border-radius:20px;font-size:11px;line-height:11px;min-width:36px;display:inline-block;text-align:center;float:right;padding:1px 6px 0 6px;height:14px;", multipliedWinAmount, ";");
export const MultipliersHeader = /*#__PURE__*/styled("div", {
  target: "e1e5d8207"
})("background-color:rgba(0,0,0,", tints.secondary, ");padding-left:16px;font-size:12px;line-height:28px;");
export const Multipliers = /*#__PURE__*/styled("div", {
  target: "e1e5d8208"
})("display:flex;justify-content:center;padding:4px 0;margin-bottom:8px;height:68px;background:rgba(255,255,255,0.07);> svg{height:100%;width:auto;margin:0 12px;}");