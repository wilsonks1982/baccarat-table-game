import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { SIZES } from '../../constants/es';
import { theme } from '../theme';
var palette = theme.palette,
    typography = theme.typography,
    tints = theme.tints;
export var ICON_HEIGHT = 18;
export var HEADER_HEIGHT = 32;
export var iconClassName = /*#__PURE__*/css("color:", palette.foreground, ";fill:", palette.foreground, ";cursor:pointer;");
export var Container = /*#__PURE__*/styled("header", {
  target: "e12q0s0y0"
})("position:relative;background:", palette.background, ";color:", palette.foreground, ";top:0;width:auto;height:", HEADER_HEIGHT, "px;display:flex;align-items:center;justify-content:space-between;user-select:none;overflow:hidden;font-family:", typography.font, ",sans-serif;padding:0 ", SIZES.PADDING, "px;:before{content:'';position:absolute;width:100%;height:100%;left:0;top:0;background:rgba(0,0,0,", tints.darker, ");pointer-events:none;z-index:0;}");
var headerParts = /*#__PURE__*/css("display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;position:relative;");
export var Left = /*#__PURE__*/styled("div", {
  target: "e12q0s0y1"
})(headerParts, ";");
export var Center = /*#__PURE__*/styled("div", {
  target: "e12q0s0y2"
})(headerParts, ";box-sizing:border-box;padding:0 ", SIZES.PADDING, "px;");
export var Right = /*#__PURE__*/styled("div", {
  target: "e12q0s0y3"
})(headerParts, ";");
export var Title = /*#__PURE__*/styled("h3", {
  target: "e12q0s0y4"
})("margin:0;margin-left:8px;font-size:14px;font-weight:bold;text-transform:uppercase;");