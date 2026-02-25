import { css } from "@emotion/css";
import styled from "@emotion/styled";
import { theme } from "../theme";

var palette = theme.palette;
var DARK_OVERLAY = "rgba(0, 0, 0, 0.54)";
var LIGHT_OVERLAY = "rgba(255, 255, 255, 0.20)";
var WIDTH = 42;
var HEIGHT = 24;
var BORDER_WIDTH = 1;
var KNOB_OFFSET = 1;
var TRANSITION_DURATION = 0.14;
export var Container = /*#__PURE__*/ styled("div", {
  target: "e1h4r2hf0",
})(
  "box-sizing:border-box;border:1px solid ",
  DARK_OVERLAY,
  ";width:",
  WIDTH,
  "px;height:",
  HEIGHT,
  "px;border-radius:",
  HEIGHT / 2,
  "px;position:relative;overflow:hidden;cursor:pointer;"
);
export var containerOn = /*#__PURE__*/ css(
  "border-color:",
  palette.accent,
  ";"
);
export var Track = /*#__PURE__*/ styled("div", {
  target: "e1h4r2hf1",
})(
  "position:absolute;width:100%;height:100%;top:0;left:0;background-color:",
  DARK_OVERLAY,
  ";transition:background-color ",
  TRANSITION_DURATION,
  "s linear;"
);
export var trackOn = /*#__PURE__*/ css("background-color:", LIGHT_OVERLAY, ";");
export var Knob = /*#__PURE__*/ styled("div", {
  target: "e1h4r2hf2",
})(
  "position:absolute;width:",
  HEIGHT - 2 * BORDER_WIDTH - 2 * KNOB_OFFSET,
  "px;height:",
  HEIGHT - 2 * BORDER_WIDTH - 2 * KNOB_OFFSET,
  "px;border-radius:50%;background-color:",
  palette.foreground,
  ";top:",
  KNOB_OFFSET,
  "px;bottom:",
  KNOB_OFFSET,
  "px;margin-left:",
  BORDER_WIDTH + KNOB_OFFSET,
  "px;transition:margin-left ",
  TRANSITION_DURATION,
  "s ease-in-out;"
);
export var knobOn = /*#__PURE__*/ css("margin-left:", WIDTH - HEIGHT, "px;");
