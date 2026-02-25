import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { theme } from '../theme';
var palette = theme.palette;
export var Container = /*#__PURE__*/styled("div", {
  target: "e17lboy0"
})("position:absolute;display:flex;top:0;width:100%;height:100%;z-index:10;pointer-events:none;");
export var rightAlign = /*#__PURE__*/css("justify-content:flex-end;");
export var leftAlign = /*#__PURE__*/css("justify-content:flex-start;");
export var Backdrop = /*#__PURE__*/styled("div", {
  target: "e17lboy1"
})("position:absolute;z-index:-10000000;top:0;left:0;width:0;height:0;opacity:0;transition:opacity 0.27s linear;background-color:", palette.backgroundDark || palette.background, ";pointer-events:all;");
export var panel = /*#__PURE__*/css("pointer-events:all;");
export var backdropVisibleClassName = /*#__PURE__*/css("opacity:0.12;width:100%;height:100%;z-index:-1;");
export var closedStyleTop = /*#__PURE__*/css("transform:translate(0,-100%);");
export var closedStyleLeft = /*#__PURE__*/css("transform:translate(-100%,0);");
export var closedStyleRight = /*#__PURE__*/css("transform:translate(100%,0);");