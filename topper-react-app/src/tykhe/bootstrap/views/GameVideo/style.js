import { css } from "@emotion/css";
import styled from "@emotion/styled";
import { SIZES } from "../../../constants/es";
import { theme } from "../../theme";
const { palette } = theme;
const HEADER_PORTRAIT_OFFSET = SIZES.STATUSBAR_PORTRAIT_HEIGHT;
const HEADER_LANDSCAPE_OFFSET = SIZES.STATUSBAR_LANDSCAPE_HEIGHT;
const SHADOW_SIZE = 80;
// export const VideoContainer = /*#__PURE__*/ styled("div", {
//   target: "e56dw0b0",
// })("position:absolute;width:100%;height:100%;top:0;left:0;");

export const VideoContainer = styled.div`
    position:absolute;
    width:50%
    height:50%;
    top:22%;
    left:36%;
`

export const mobileClassName = /*#__PURE__*/ css(
  "top:",
  HEADER_LANDSCAPE_OFFSET,
  "px;z-index:0;@media all and (orientation:landscape){height:calc(100% - ",
  HEADER_LANDSCAPE_OFFSET,
  "px);}@media all and (orientation:portrait){top:",
  HEADER_PORTRAIT_OFFSET,
  "px;height:75.25vw;max-height:40vh;#video-container{position:absolute !important;}video{object-fit:contain !important;}:after{content:'';position:absolute;left:0;box-shadow:0 0 ",
  SHADOW_SIZE,
  "px 20px ",
  palette.background,
  ";width:100%;height:0;top:100%;}}"
);
export const hideTintClassName = /*#__PURE__*/ css(
  "@media all and (orientation:portrait){:after{display:none;}}"
);
export const fullWidthVideo = /*#__PURE__*/ css(
  "@media all and (orientation:portrait){width:100vw;height:56.25vw;max-height:56.25vw;}"
);

