import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { SIZES } from '../../constants/es';
import { theme } from '../../bootstrap/theme';
import { backgroundImageCover } from '../styles';
var palette = theme.palette,
    typography = theme.typography;
var FOOTER_DESKTOP_HEIGHT = SIZES.FOOTER_DESKTOP_HEIGHT;

export var desktopDrawer = /*#__PURE__*/css("width:248px;height:auto;max-height:60%;border-radius:8px;right:10px;transition:all 0.27s ease-in-out;");
export var desktopDrawerClosed = /*#__PURE__*/css("pointer-events:none;right:0px;");

export var Container = /*#__PURE__*/styled("div", {
  target: "eaobzuf0"
})("display:inline-flex;flex-direction:column;width:250px;height:100%;font-family:", typography.font, ",sans-serif;");

export var mobileContainer = /*#__PURE__*/css("> header{height:100px;width:100%;}");

export var panelHeader = /*#__PURE__*/css(":before{background:transparent;}");
export var Header = /*#__PURE__*/styled("header", {
  target: "eaobzuf1"
})("display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;");
export var desktopHeader = /*#__PURE__*/css("height:60px;");
export var Greeting = /*#__PURE__*/styled("span", {
  target: "eaobzuf2"
})("display:inline;text-align:center;padding:10px;color:", palette.foreground, ";font-size:", typography.size, ";");
export var Highlight = /*#__PURE__*/styled("span", {
  target: "eaobzuf3"
})("color:", palette.highlight, ";");
export var Heading = /*#__PURE__*/styled("h4", {
  target: "eaobzuf4"
})("color:", palette.highlight, ";font-size:", typography.size, ";margin:0;margin-top:10px;");
export var Logo = /*#__PURE__*/styled("div", {
  target: "eaobzuf5"
})("width:70px;height:70px;", backgroundImageCover, ";background-size:contain;");
export var Widgets = /*#__PURE__*/styled("nav", {
  target: "eaobzuf6"
})("position:relative;margin-bottom:", FOOTER_DESKTOP_HEIGHT, "px;> div:first-child{position:absolute !important;}&::after{content:'';position:absolute;bottom:-", FOOTER_DESKTOP_HEIGHT, "px;width:100%;background-color:red;opacity:0.87;box-shadow:0px 0px 60px 60px ", palette.background, ";}");
export var noShadow = /*#__PURE__*/css("&::after{box-shadow:0 0;}");
export var flexOne = /*#__PURE__*/css("flex:1;");