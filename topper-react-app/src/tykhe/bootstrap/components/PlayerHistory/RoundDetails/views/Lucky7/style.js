import styled, { css } from 'react-emotion';
import { theme } from '../../../../../theme';
const {
  palette,
  tints
} = theme;
export const getContainerClassName = mainBets => /*#__PURE__*/css("table > tbody > tr:nth-of-type(", mainBets.length + 1, "):not(:last-of-type){text-transform:uppercase;color:", palette.primaryContrast, ";}");
export const Container = /*#__PURE__*/styled("div", {
  target: "e1mjj25t0"
})("height:100%;position:relative;table{width:100%;thead{background-color:rgba(0,0,0,", tints.secondary, ");}tbody{tr:last-child{background-color:rgba(0,0,0,", tints.secondary, ");}}tr:last-of-type{td:first-child{color:", palette.primaryContrast, ";}}td:not(:first-child){white-space:nowrap;}}");
export const Header = /*#__PURE__*/styled("div", {
  target: "e1mjj25t1"
})("width:100%;height:90px;padding:4px 0;position:relative;display:flex;justify-content:space-between;");
export const CardsDisplay = /*#__PURE__*/styled("div", {
  target: "e1mjj25t2"
})("display:flex;flex-flow:row;justify-content:center;align-items:center;height:50%;width:100%;");
export const CardWrapper = /*#__PURE__*/styled("span", {
  target: "e1mjj25t3"
})("height:100%;");
export const CardValue = /*#__PURE__*/styled("span", {
  target: "e1mjj25t4"
})("font-weight:900;font-size:18px;line-height:21px;color:", palette.primaryContrast, ";");
export const Section = /*#__PURE__*/styled("div", {
  target: "e1mjj25t5"
})("position:relative;background:rgba(255,255,255,0.07);flex:auto;height:100%;display:inline-flex;flex-flow:column;justify-content:center;align-items:center;padding:0 16px;h4{margin:6px auto 0;font-size:10px;text-align:center;color:", palette.primaryContrast, ";}");
export const WinnerLabel = /*#__PURE__*/styled("h3", {
  target: "e1mjj25t6"
})("margin:0 auto 6px;font-size:12px;line-height:14px;font-weight:500;text-align:center;color:", palette.foreground, ";");
export const Winner = /*#__PURE__*/styled("span", {
  target: "e1mjj25t7"
})("margin:0 auto;font-size:18px;line-height:21px;font-weight:900;text-align:center;text-transform:uppercase;color:", palette.primaryContrast, ";");
export const Spacer = /*#__PURE__*/styled("span", {
  target: "e1mjj25t8"
})("width:4px;height:8px;flex:none;");