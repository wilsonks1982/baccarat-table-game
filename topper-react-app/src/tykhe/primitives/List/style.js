import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { SIZES } from '../../constants/es';
import { theme } from '../theme';
var palette = theme.palette,
    tints = theme.tints,
    typography = theme.typography;
var ITEM_HEIGHT = 40;

export var Ul = /*#__PURE__*/styled("ul", {
  target: "epde3aw0"
})("margin:0;padding:0;font-family:", typography.font, ",sans-serif;color:", palette.foreground, ";fill:", palette.foreground, ";");
export var Li = /*#__PURE__*/styled("li", {
  target: "epde3aw1"
})("position:relative;margin:0;width:auto;height:", ITEM_HEIGHT, "px;transition:background-color 0.14s ease-in-out;background-color:transparent;display:flex;flex-direction:row;align-items:center;justify-content:flex-start;cursor:pointer;&:hover{background-color:rgba(0,0,0,", tints.darker, ");}");
export var itemWithDivider = /*#__PURE__*/css("&::before{content:'';position:absolute;width:100%;height:1px;top:0;left:0;background-color:", palette.foreground, ";opacity:", tints.divider, ";}");
var listParts = /*#__PURE__*/css("display:inline-flex;align-items:center;justify-content:center;color:", palette.foreground, ";fill:", palette.foreground, ";flex-shrink:0;");
export var Visual = /*#__PURE__*/styled("div", {
  target: "epde3aw2"
})(listParts, ";width:", ITEM_HEIGHT, "px;opacity:", tints.primary, ";");
export var Text = /*#__PURE__*/styled("div", {
  target: "epde3aw3"
})("flex-grow:1;width:auto;height:auto;display:inline-grid;");
var commonTextRules = /*#__PURE__*/css("font-weight:normal;margin:2px 0;padding:0 ", SIZES.PADDING, "px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;");
export var Primary = /*#__PURE__*/styled("h4", {
  target: "epde3aw4"
})(commonTextRules, ";font-size:16px;opacity:", tints.primary, ";");
export var Secondary = /*#__PURE__*/styled("h5", {
  target: "epde3aw5"
})(commonTextRules, ";font-size:14px;opacity:", tints.secondary, ";");
export var Action = /*#__PURE__*/styled("div", {
  target: "epde3aw6"
})(listParts, ";width:", ITEM_HEIGHT, "px;opacity:", tints.primary, ";margin-left:auto;");