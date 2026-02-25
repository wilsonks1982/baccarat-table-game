import { keyframes, css } from "@emotion/css";
import styled from "@emotion/styled";
import { SIZES } from "../../constants/es";
import { theme } from "../theme";

var palette = theme.palette,
  typography = theme.typography;
export var ENTER_TIME = 400;
export var LEAVE_TIME = ENTER_TIME;
var fadeIn = /*#__PURE__*/ keyframes("from{opacity:0}to{opacity:1}");
var flexCenter = /*#__PURE__*/ css(
  "justify-content:center;align-items:center;"
);
export var Container = /*#__PURE__*/ styled("div", {
  target: "e1fpkwba0",
})(
  "background-color:",
  palette.background,
  ";color:",
  palette.foreground,
  ";font-family:",
  typography.font,
  ",sans-serif;font-size:14px;position:absolute;margin:auto;display:inline-flex;width:auto;",
  flexCenter,
  ";align-content:center;text-align:center;border-radius:8px;padding:4px 60px;z-index:22;user-select:none;opacity:1;animation:",
  fadeIn,
  " ",
  ENTER_TIME / 1000,
  "s linear 1;transition:opacity ",
  LEAVE_TIME / 1000,
  "s ",
  LEAVE_TIME / 1000 / 2,
  "s linear;margin-top:10px;"
);
export var StyledDescription = /*#__PURE__*/ styled("div", {
  target: "e1fpkwba1",
})("text-align:center;font-weight:500;");
export var notificationMobileClassName = /*#__PURE__*/ css(
  "margin-top:",
  SIZES.STATUSBAR_LANDSCAPE_HEIGHT,
  "px;position:fixed;border-radius:0;opacity:0.9;width:100%;left:0px;right:0;padding-top:4px;@media all and (orientation:portrait){margin-top:",
  SIZES.STATUSBAR_PORTRAIT_HEIGHT,
  "px;padding:0;}"
);
