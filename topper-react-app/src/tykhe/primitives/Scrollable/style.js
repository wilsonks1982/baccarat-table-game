import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import { theme } from "../theme";
var palette = theme.palette,
  tints = theme.tints;
var SCROLLBAR_SIZE = 6;
var common = /*#__PURE__*/ css(
  "position:absolute;width:100%;height:100%;top:0;left:0;right:0;bottom:0;"
);

export var Container = /*#__PURE__*/ styled("div", {
  target: "ewtgi6w0",
})("position:absolute;width:100%;height:100%;top:0;left:0;right:0;bottom:0;overflow:hidden;");

export var thumbCommon = /*#__PURE__*/ css(
  "box-sizing:border-box;border-radius:",
  SCROLLBAR_SIZE / 2,
  "px;background-color:rgba(0,0,0,",
  tints.darker,
  ");border:1px solid ",
  palette.foreground,
  ";z-index:501;opacity:",
  tints.secondary,
  ";"
);
export var trackCommon = /*#__PURE__*/ css(
  "box-sizing:border-box;border-radius:",
  SCROLLBAR_SIZE / 2,
  "px;background-color:rgba(0,0,0,",
  tints.dark,
  ");z-index:500;"
);
export var vThumb = /*#__PURE__*/ css(thumbCommon, ";");
export var vThumbStyle = {
  width: SCROLLBAR_SIZE,
  opacity: tints.secondary,
};
export var hThumb = /*#__PURE__*/ css(thumbCommon, ";");
export var hThumbStyle = {
  height: SCROLLBAR_SIZE,
  opacity: tints.secondary,
};
export var vTrack = /*#__PURE__*/ css(
  trackCommon,
  ";right:",
  SCROLLBAR_SIZE,
  "px;top:",
  SCROLLBAR_SIZE,
  "px;bottom:",
  SCROLLBAR_SIZE,
  "px;"
);
export var vTrackStyle = {
  width: SCROLLBAR_SIZE,
  height: "auto",
  opacity: tints.secondary,
};
export var hTrack = /*#__PURE__*/ css(
  trackCommon,
  ";bottom:",
  SCROLLBAR_SIZE,
  "px;left:",
  SCROLLBAR_SIZE,
  "px;right:",
  SCROLLBAR_SIZE,
  "px;"
);
export var hTrackStyle = {
  height: SCROLLBAR_SIZE,
  width: "auto",
  opacity: tints.secondary,
};
