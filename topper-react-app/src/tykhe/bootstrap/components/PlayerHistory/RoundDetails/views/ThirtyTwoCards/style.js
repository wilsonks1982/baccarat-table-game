import styled, { css } from 'react-emotion';
import { theme } from '../../../../../theme';
const {
  palette,
  tints
} = theme;
export const getContainerClassName = mainBets => /*#__PURE__*/css("table > tbody > tr:nth-of-type(", mainBets.length + 1, "):not(:last-of-type){text-transform:uppercase;color:", palette.primaryContrast, ";}");
export const Container = /*#__PURE__*/styled("div", {
  target: "ekidwco0"
})("height:100%;position:relative;table{width:100%;thead{background-color:rgba(0,0,0,", tints.secondary, ");}tbody{tr:last-child{background-color:rgba(0,0,0,", tints.secondary, ");}}tr:last-of-type{td:first-child{color:", palette.primaryContrast, ";}}td:not(:first-child){white-space:nowrap;}}");
export const Header = /*#__PURE__*/styled("div", {
  target: "ekidwco1"
})("padding-left:4px;padding-right:4px;width:100%;height:120px;position:relative;display:flex;justify-content:space-between;");
export const Section = /*#__PURE__*/styled("div", {
  target: "ekidwco2"
})("position:relative;flex:auto;height:100%;display:inline-flex;flex-flow:row;justify-content:center;align-items:center;padding:0 0px;h4{margin:6px auto 0;font-size:10px;text-align:center;color:", palette.primaryContrast, ";}");
export const HandContainer = /*#__PURE__*/styled("div", {
  target: "ekidwco3"
})("padding-left:14px;display:inline-flex;flex-flow:column;width:23%;margin:2% 1% 2% 1%;border:0px solid #ffb300;background:rgba(255,255,255,0.07);");