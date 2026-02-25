import {
  css,
} from '@emotion/css';
import styled from '@emotion/styled';

import {
  SIZES
} from '../../../constants/es';
import {
  theme
} from '../../theme';
import config from '../../config';
const {
  palette
} = theme;
export const SIZE = SIZES.MOBILE_BET_TOOLBAR_SIZE || 48;
export const MOBILE_HEIGHT = SIZE;
const CENTER_WIDTH = SIZE;
const MIN_BUTTON_WIDTH = 40;
const orderMap = [3, 2, 0, 1];
export const Container = /*#__PURE__*/ styled("div", {
  target: "e1o4d4zf0"
})("width:20%;display:inline-flex;align-items:center;margin:8px 0;justify-content:center;align-items:center;pointer-events:all;flex:none;button{margin:0 4px;min-width:", MIN_BUTTON_WIDTH, "px;position:relative;padding:0;width:100%;}");
export const mobileContainer = /*#__PURE__*/ css("position:relative;bottom:0;left:0;display:flex;background:", palette.primary, ";margin:0;padding:8px 0;height:", MOBILE_HEIGHT, "px;transition:margin 0.2s linear;button{margin:0 6px;flex:auto;}@media all and (orientation:landscape){padding:8px 25%;&:before{content:'';position:absolute;width:120%;height:100%;background:linear-gradient(270deg,", palette.primary, " 0%,", palette.primary, " 50%,transparent 90%);top:0;right:0;}}");
export const verticalContainer = /*#__PURE__*/ css("@media all and (orientation:landscape){background:linear-gradient(270deg,", palette.primary, " 0%,", palette.primary, " 50%,transparent 90%);position:absolute;width:62px;height:100%;top:0;left:100%;display:flex;flex-flow:column;margin-left:-62px;padding:0;padding-top:", SIZES.APPBAR_PORTRAIT_HEIGHT, "px;padding-bottom:", !!(config || {}).sparseFooter * SIZES.FOOTER_MOBILE_LANDSCAPE_HEIGHT + 16, "px;justify-content:space-around;> *{", orderMap.reduce((acc, x, i) => `${acc}
        &:nth-child(${i + 1}) {
          order: ${x}
        }
      `, ''), "}button{width:", 42, "px;height:", 42, "px;flex:none !important;overflow:visible;margin-bottom:10px;> span{max-width:none;position:absolute;bottom:-4px;transform:translateY(100%);}}}@media (orientation:landscape) and (max-height:360px){button{max-height:", 42, "px;flex:1 !important;margin-bottom:4px;> div{margin-top:-8px;}> span{font-size:smaller;bottom:2px;transform:translateY(0);}}}");
export const hiddenContainer = /*#__PURE__*/ css("margin-bottom:-", MOBILE_HEIGHT, "px;");
export const verticallyHiddenContainer = /*#__PURE__*/ css("@media (orientation:landscape){margin-bottom:0;margin-left:0;}");
export const denseButton = /*#__PURE__*/ css("max-width:", CENTER_WIDTH, "px;");
export const clearClassName = /*#__PURE__*/ css("flex:3 !important;");
export const rebetClassName = /*#__PURE__*/ css("flex:3 !important;");
export const doubleClassName = /*#__PURE__*/ css("flex:3 !important;");
export const undoClassName = /*#__PURE__*/ css("flex:3 !important;");
export const ChipSelectorContainer = /*#__PURE__*/ styled("div", {
  target: "e1o4d4zf1"
})("width:", SIZE, "px;height:", SIZE, "px;position:relative;display:flex;justify-content:center;align-items:center;z-index:1;> div:first-child{width:100vw;height:100vh;bottom:-4px;left:0;position:fixed;}");
export const verticalChipSelectorContainer = /*#__PURE__*/ css("transform:rotate(-90deg);height:54px;z-index:1;> div:first-child{left:auto;}");
export const mobileChipSelector = /*#__PURE__*/ css("transform:scale(0.75);transition:transform 0.27s linear;position:absolute;bottom:0;margin:auto;pointer-events:all;");
export const expandedMobileChipSelector = /*#__PURE__*/ css("transform:scale(1);margin-bottom:0;");
export const offsetVerticalChipSelector = /*#__PURE__*/ css("@media (orientation:landscape) and (max-height:410px){transform:scale(0.75) translateX(13%);}");
export const verticalToolbarChipSelector = /*#__PURE__*/ css("> div > *{transform:rotate(90deg);}");