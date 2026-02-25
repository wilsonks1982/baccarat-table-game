import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import { SIZES } from "../../../constants/es";
import { theme } from "../../theme";
const { palette } = theme;
const blinkAnimation = /*#__PURE__*/ keyframes(
  "from,to{opacity:1;}50%{opacity:.5;}"
);
const myBetsColorAnimation = /*#__PURE__*/ keyframes(
  "from,to{color:",
  palette.foreground,
  ";}50%{color:",
  palette.accent,
  ";}"
);
export const LimitsIconClass = /*#__PURE__*/ css(
  "transition-duration:0.5s;transform-origin:center;margin-left:5px;"
);
export const Rotate = /*#__PURE__*/ css("transform:rotate(180deg);");
export const LastBetsClassName = /*#__PURE__*/ css(
  "animation-name:",
  blinkAnimation,
  ";animation-duration:1s;animation-iteration-count:infinite;animation-timing-function:ease-in-out;"
);
export const Status = /*#__PURE__*/ styled("div", {
  target: "e64vnyf0",
})();
export const RoundDisplay = /*#__PURE__*/ styled("span", {
  target: "e64vnyf1",
})();
export const ProgressBar = /*#__PURE__*/ styled("span", {
  target: "e64vnyf2",
})(
  "position:absolute;left:0;top:0;height:100%;width:100%;transition:width 1s linear,background 1s linear;"
);
export const Track = /*#__PURE__*/ styled("span", {
  target: "e64vnyf3",
})(
  "position:absolute;height:1px;width:100%;left:0;bottom:-1px;background:#546089;"
);
export const mobileMyBetsClassName = /*#__PURE__*/ css(
  "user-select:none;@media all and (orientation:portrait){position:absolute;top:",
  SIZES.APPBAR_PORTRAIT_HEIGHT + 4,
  "px;}"
);
export const highlightedMyBetsClassName = /*#__PURE__*/ css(
  "& svg{animation-name:",
  myBetsColorAnimation,
  ";animation-duration:1s;animation-iteration-count:infinite;animation-timing-function:ease-in-out;}"
);
export const iconWithBadgeClassName = /*#__PURE__*/ css(
  "position:relative;&:after{content:'';position:absolute;top:-3px;right:-3px;width:10px;height:10px;border-radius:50%;background-color:",
  palette.highlight,
  ";}"
);
