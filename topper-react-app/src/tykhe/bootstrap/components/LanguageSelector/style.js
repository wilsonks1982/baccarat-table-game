import { css } from "@emotion/css";
import styled from "@emotion/styled";
import { SIZES } from "../../../constants/es";
import { theme } from "../../theme";
const { tints, palette, typography } = theme;
const ITEM_HEIGHT = 40;
const ITEM_PADDING = 60;
export const CONTAINER_OFFSET = 10;
export const CHECKMARK_WIDTH = 24;
export const CHECKMARK_MARGIN = 10;
const listParts = /*#__PURE__*/ css(
  "display:inline-flex;align-items:center;justify-content:center;color:",
  palette.foreground,
  ";fill:",
  palette.foreground,
  ";flex-shrink:0;"
);
const backgroundStyle = /*#__PURE__*/ css(
  "transition:background-color 0.14s ease-in-out;background-color:transparent;&:hover{background-color:rgba(0,0,0,",
  tints.darker,
  ");}"
);
export const Visual = /*#__PURE__*/ styled("div", {
  target: "emz9y8l0",
})(listParts, ";width:40px;opacity:", tints.primary, ";");
export const Text = /*#__PURE__*/ styled("div", {
  target: "emz9y8l1",
})("flex-grow:1;width:auto;height:auto;display:inline-grid;");
const commonTextRules = /*#__PURE__*/ css(
  "font-weight:normal;margin:2px 0;padding:0 ",
  SIZES.PADDING,
  "px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"
);
export const Primary = /*#__PURE__*/ styled("h4", {
  target: "emz9y8l2",
})(commonTextRules, ";font-size:16px;opacity:", tints.primary, ";");
export const Container = /*#__PURE__*/ styled("div", {
  target: "emz9y8l3",
})(
  "position:absolute;transform:translate(-100%,0);height:220px;min-width:200px;background:",
  palette.background,
  ";border-radius:8px;"
);
export const StyledSelect = /*#__PURE__*/ styled("ul", {
  target: "emz9y8l4",
})(
  "margin:0;padding:10px 0;font-family:",
  typography.font,
  ",sans-serif;color:",
  palette.foreground,
  ";fill:",
  palette.foreground,
  ";list-style:none;"
);
export const StyledOption = /*#__PURE__*/ styled("li", {
  target: "emz9y8l5",
})(
  "height:",
  ITEM_HEIGHT,
  "px;cursor:pointer;padding:0 0 0 ",
  ITEM_PADDING,
  "px;display:flex;align-items:center;",
  ({ checked }) =>
    checked &&
    /*#__PURE__*/ css(
      "padding:0 0 0 ",
      ITEM_PADDING - CHECKMARK_WIDTH - CHECKMARK_MARGIN,
      "px;"
    ),
  " ",
  backgroundStyle,
  ";"
);
export const Select = /*#__PURE__*/ styled("select", {
  target: "emz9y8l6",
})("position:absolute;width:100%;height:100%;opacity:0;");
export const Option = /*#__PURE__*/ styled("option", {
  target: "emz9y8l7",
})();
export const Li = /*#__PURE__*/ styled("li", {
  target: "emz9y8l8",
})(
  "padding:0 10px 0 20px;position:relative;margin:0;width:auto;height:40px;display:flex;flex-direction:row;align-items:center;justify-content:flex-start;cursor:pointer;overflow:hidden;",
  backgroundStyle,
  ";"
);
