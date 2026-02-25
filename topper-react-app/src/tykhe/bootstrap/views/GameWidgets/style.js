import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { theme } from '../../theme';
const {
  palette,
  typography
} = theme;
const HEADER_SIZE = 30;
const FOOTER_SIZE = 8;
export const DrawerContainer = /*#__PURE__*/styled("div", {
  target: "eiz5n9s0"
})("position:absolute;top:0;left:0;right:0;width:auto;height:100%;user-select:none;pointer-events:none;color:", palette.foreground, ";fill:", palette.foreground, ";");
export const mobileDrawerContainer = /*#__PURE__*/css("height:100%;");
export const Header = /*#__PURE__*/styled("div", {
  target: "eiz5n9s1"
})("position:relative;top:0;left:0;width:auto;height:", HEADER_SIZE, "px;background:", palette.backgroundDark, ";padding:5px;display:flex;flex-direction:row;flex-wrap:nowrap;align-items:center;");
export const Label = /*#__PURE__*/styled("div", {
  target: "eiz5n9s2"
})("width:100%;display:flex;justify-content:center;text-align:center;align-items:center;font-weight:bold;> span{margin-left:5px;text-transform:uppercase;}");
export const chatHeaderClassName = /*#__PURE__*/css("background:", palette.background, ";");
export const chatDrawerClassName = /*#__PURE__*/css("> div{padding-bottom:0;}");
export const Body = /*#__PURE__*/styled("div", {
  target: "eiz5n9s3"
})("position:relative;width:auto;height:100%;font-size:", typography.size, ";");
export const Container = /*#__PURE__*/styled("div", {
  target: "eiz5n9s4"
})("overflow:hidden;font-family:'Roboto';height:100%;");
export const desktopBodyClassName = /*#__PURE__*/css("height:calc(100% - ", HEADER_SIZE, "px);");
export const desktopDrawerClassName = /*#__PURE__*/css("transform:translate(-10px,0);> div{padding-bottom:", FOOTER_SIZE, "px;}");
export const tipsClassName = /*#__PURE__*/css("background:transparent;");
export const myBetsPanelMobileClassName = /*#__PURE__*/css("width:80%;@media all and (orientation:landscape){width:50%;}");