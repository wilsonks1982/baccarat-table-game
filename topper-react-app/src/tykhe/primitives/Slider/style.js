import { css } from "@emotion/css";
import styled from "@emotion/styled";
import { theme } from "../theme";
var palette = theme.palette;
var INPUT_SIZE = 24;
var TRACK_HEIGHT = 2;
var KNOB_SIZE = 14;
var INDICATOR_COLOR = palette.accent;
var TRACK_COLOR = "#848484";
var KNOB_COLOR = palette.foreground;
var centered = /*#__PURE__*/ css(
  "position:absolute;top:0;bottom:0;left:0;right:0;margin:auto;"
);
var leftFloat = /*#__PURE__*/ css(
  "position:absolute;top:0;bottom:0;left:0;margin:auto;"
);
export var InputGroup = /*#__PURE__*/ styled("div", {
  target: "e1u7d4sy0",
})("position:relative;width:100%;height:", INPUT_SIZE, "px;");
export var Input = /*#__PURE__*/ styled("input", {
  target: "e1u7d4sy1",
})(
  "opacity:0 !important;user-select:none;width:100%;height:100%;",
  centered,
  ";margin:auto;z-index:1;"
);
export var Indicator = /*#__PURE__*/ styled("div", {
  target: "e1u7d4sy2",
})(
  leftFloat,
  ";height:",
  TRACK_HEIGHT,
  "px;background-color:",
  INDICATOR_COLOR,
  ";"
);
export var Knob = /*#__PURE__*/ styled("div", {
  target: "e1u7d4sy3",
})(
  leftFloat,
  ";width:",
  KNOB_SIZE,
  "px;height:",
  KNOB_SIZE,
  "px;border-radius:50%;background-color:",
  KNOB_COLOR,
  ";transform:translateX(-50%);"
);
export var Track = /*#__PURE__*/ styled("div", {
  target: "e1u7d4sy4",
})(
  centered,
  ";width:calc(100% - ",
  KNOB_SIZE,
  "px);height:",
  TRACK_HEIGHT,
  "px;background-color:",
  TRACK_COLOR,
  ";"
);
