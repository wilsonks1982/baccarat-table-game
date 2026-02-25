import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import bowser from "bowser";

import { hex2rgba } from "../../../utils";
import { theme } from "../../theme";
import { SIZES, TRANSITION_TIME } from "./constants";

var palette = theme.palette,
  typography = theme.typography;

export const fadeInAnimation = keyframes`
  from{
    opacity:0;
  }
  to{
    opacity:1;
  }
`;
export var flexCenter = /*#__PURE__*/ css(
  "justify-content:center;align-items:center;"
);
export var singleLine = /*#__PURE__*/ css(
  "white-space:nowrap;text-overflow:ellipsis;"
);
export var disableTextSelection = /*#__PURE__*/ css("user-select:none;");
var fontStyles = /*#__PURE__*/ css(
  "font-family:",
  typography.font,
  ",sans-serif;font-style:normal;font-stretch:normal;line-height:normal;letter-spacing:normal;font-size:",
  SIZES.LABEL_SIZE,
  "px;font-weight:900;text-shadow:0 0 1px rgba(0,0,0,0.6);"
);
export var Container = /*#__PURE__*/ styled("div", {
  target: "e1hz1300",
})(
  "width:100%;height:100%;position:absolute;top:0%;left:0;pointer-events:none;user-select:none;display:flex;justify-content:center;align-items:center;"
);

export var ResultMessageContainer = /*#__PURE__*/ styled("div", {
  target: "e1hz1301",
})(
  fontStyles,
  ";color:",
  palette.primaryContrast,
  ";display:flex;flex-flow:column nowrap;white-space:nowrap;justify-content:center;align-items:center;box-sizing:border-box;width:",
  SIZES.DESKTOP_WIDTH,
  ";padding-top:20px;padding-bottom:20px;animation:",
  fadeInAnimation,
  " ",
  TRANSITION_TIME,
  "s linear;"
);
export var mobileResultMessageContainerStyle = /*#__PURE__*/ css(
  "position:absolute;background:linear-gradient(to bottom,",
  hex2rgba(palette.background, 0.2),
  ",",
  hex2rgba(palette.background, 0.7),
  ");top:0;left:0;padding:0;height:100%;width:",
  SIZES.MOBILE_WIDTH,
  ";z-index:2;",
  !bowser.ios
    ? "\n    @media all and (orientation: portrait) {\n      top: -"
        .concat(SIZES.APPBAR_PORTRAIT_HEIGHT, "px;\n      height: calc(100% + ")
        .concat(SIZES.APPBAR_PORTRAIT_HEIGHT, "px);\n    }\n  ")
    : ""
);
export var mobileContainer = /*#__PURE__*/ css(
  "position:relative;flex:auto;bottom:0;flex-flow:column nowrap;align-items:flex-start;justify-content:start;@media all and (orientation:landscape){position:fixed;height:100%;}"
);
export var fixedContainer = /*#__PURE__*/ css(
  "position:fixed;height:100%;@media all and (orientation:portrait){top:0;height:100%;}"
);


//Win Message Styling

export var WinMessage = /*#__PURE__*/ styled("div", {
  target: "e1hz1302",
})(
  "width:auto;font-size:40px;background-color: #f00;font-weight:900;display:flex;flex-flow:column nowrap;align-items:center;text-align:center;margin-top:19px;text-transform:uppercase;flex-shrink:0;text-shadow:1px 1px 1px #000;"
);


export var mobileWinMessageStyles = /*#__PURE__*/ css(
  "font-size:40px;margin-top:4px;"
);
export var StyledAmount = /*#__PURE__*/ styled("div", {
  target: "e1hz1303",
})(singleLine, ";font-color: #ff0; font-size:40px;font-weight:900;text-shadow:1px 1px 1px #000;");

export var mobileAmountStyles = /*#__PURE__*/ css("font-size:40px;");
export var TipButton = /*#__PURE__*/ styled("div", {
  target: "e1hz1304",
})(
  "display:flex;",
  flexCenter,
  ";text-align:center;",
  fontStyles,
  ";",
  disableTextSelection,
  ";font-size:",
  SIZES.TIP_LABEL_SIZE,
  "px;font-weight:bold;cursor:pointer;border-radius:6pt;padding:4px 20px;text-transform:none;margin-top:14px;pointer-events:all;background:",
  palette.highlight,
  ";color:",
  palette.highlightContrast,
  ";text-shadow:1px 1px 1px #000;"
);
export var desktopTipsButton = /*#__PURE__*/ css(
  "padding:12px 56px;margin-top:12px;text-shadow:none;"
);
export var winnerListClassName = /*#__PURE__*/ css(
  "height:100%;max-height:",
  bowser.ios ? "40%" : "50%",
  ";@media all and (orientation:landscape){max-height:calc(100% - ",
  (SIZES.APPBAR_LANDSCAPE_HEIGHT || 0) +
    (SIZES.STATUSBAR_LANDSCAPE_HEIGHT || 0),
  "px);bottom:0;}"
);
export const mobileWinnerListClassName = /*#__PURE__*/ css(
  "position:absolute;top:0px;left:0px;height:100%;max-width:100%;max-height:30%;@media all and (orientation:landscape){max-height:calc(100% - ",
  (SIZES.APPBAR_LANDSCAPE_HEIGHT || 0) +
    (SIZES.STATUSBAR_LANDSCAPE_HEIGHT || 0),
  "px);bottom:0;}"
);
export var mobileJackpotClassName = /*#__PURE__*/ css(
  "margin-bottom:4px;margin:0 auto;@media all and (orientation:landscape){margin-top:26px;font-size:15px !important;}"
);
export var jackpotWinClassName = /*#__PURE__*/ css(
  "position:relative;@media all and (orientation:landscape){justify-content:flex-start;}"
);
export var jackpotContainer = /*#__PURE__*/ css("flex-flow:column nowrap;");
