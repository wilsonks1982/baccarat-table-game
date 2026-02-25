import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { theme } from '../../../theme';
import { DETAILS_HEADER_HEIGHT, DETAILS_FOOTER_HEIGHT, TINTS } from '../../../constants/history';

const {
  palette
} = theme;
const fadeIn = /*#__PURE__*/keyframes("from{opacity:0;}to{opacity:1;}");
export const fadeInAnimation = /*#__PURE__*/css("animation-name:", fadeIn, ";animation-duration:0.54s;animation-fill-mode:forwards;");
const singleLineText = /*#__PURE__*/css("white-space:nowrap;text-overflow:ellipsis;overflow:hidden;");
export const Center = /*#__PURE__*/styled("div", {
  target: "e3onlqi0"
})("height:calc(100% - ", DETAILS_FOOTER_HEIGHT, "px);width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;");
export const Container = /*#__PURE__*/styled("div", {
  target: "e3onlqi1"
})("width:100%;height:100%;flex-shrink:0;");
export const Loader = /*#__PURE__*/styled("div", {
  target: "e3onlqi2"
})("height:calc(100% - ", DETAILS_FOOTER_HEIGHT, "px);width:100%;position:relative;display:flex;align-items:center;justify-content:center;");
export const Main = /*#__PURE__*/styled("div", {
  target: "e3onlqi3"
})("height:calc(100% - ", DETAILS_HEADER_HEIGHT + DETAILS_FOOTER_HEIGHT, "px);width:100%;position:relative;", fadeInAnimation, ";");
export const Header = /*#__PURE__*/styled("header", {
  target: "e3onlqi4"
})("background:rgba(255,255,255,", TINTS.ROW, ");height:", DETAILS_HEADER_HEIGHT, "px;display:flex;flex-flow:row wrap;align-items:center;justify-content:space-between;position:relative;font-size:10px;", fadeInAnimation, ";");
export const Heading = /*#__PURE__*/styled("h4", {
  target: "e3onlqi5"
})("margin:0;padding:0 16px;flex-shrink:0;font-weight:300;p{", singleLineText, ";margin:0;padding:0;}p:not(:first-of-type){margin-top:4px;}:first-child{text-align:left;}:last-child{text-align:right;}");
export const BalanceInfo = /*#__PURE__*/styled("div", {
  target: "e3onlqi6"
})("display:flex;flex-flow:row wrap;align-items:center;justify-content:space-between;position:relative;padding:4px 16px;background:rgba(255,255,255,", TINTS.ROW, ");font-size:10px;margin-top:8px;> span{p{", singleLineText, ";margin:0px;margin-top:4px;padding:0;}> p + p{font-size:14px;color:", palette.primaryContrast, ";}}> span:last-of-type{text-align:end;}");
export const Footer = /*#__PURE__*/styled("footer", {
  target: "e3onlqi7"
})("display:flex;justify-content:space-between;align-items:center;height:", DETAILS_FOOTER_HEIGHT, "px;");
export const Button = /*#__PURE__*/styled("button", {
  target: "e3onlqi8"
})("margin:0;outline:none;-webkit-appearance:button;-webkit-tap-highlight-color:transparent;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;position:relative;overflow:hidden;user-select:none;outline:none;border-width:1px;border-style:solid;border-color:", palette.foreground, ";border-radius:8px;background:transparent;color:", palette.foreground, ";fill:", palette.foreground, ";padding:8px;cursor:pointer;flex:1;flex-shrink:0;:first-child{justify-content:flex-start;}:last-child{justify-content:flex-end;}");
export const Spacer = /*#__PURE__*/styled("div", {
  target: "e3onlqi9"
})("flex:1;padding:8px;");
export const Label = /*#__PURE__*/styled("span", {
  target: "e3onlqi10"
})(singleLineText, ";");
export const iconClassName = /*#__PURE__*/css("flex-shrink:0;");