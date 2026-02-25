import { css } from '@emotion/css';
import styled from '@emotion/styled';
import {
/* ugly eslint hack */
ENTRY_DESKTOP_HEIGHT, ENTRY_MOBILE_HEIGHT, MARGIN, TINTS } from '../../../../constants/history';
export const Cell = /*#__PURE__*/styled("div", {
  target: "ecxvboh0"
})("flex:1;padding:0 20px;");
export const fixedWidth = /*#__PURE__*/css("flex:none;flex-grow:0;flex-shrink:0;");
export const timeCell = /*#__PURE__*/css("padding:0 10px;");
export const gameNameCell = /*#__PURE__*/css(fixedWidth, ";width:30%;background:rgba(255,255,255,", TINTS.GAMENAME, ");height:100%;display:flex;justify-content:center;flex-direction:column;");
export const amountCell = /*#__PURE__*/css("padding:0 10px;max-width:25%;");
export const Item = /*#__PURE__*/styled("li", {
  target: "ecxvboh1"
})("background:rgba(255,255,255,", TINTS.ROW, ");height:", ENTRY_DESKTOP_HEIGHT, "px;display:flex;flex-flow:row nowrap;align-items:center;justify-content:flex-start;position:relative;margin-top:", MARGIN, "px;font-size:14px;cursor:pointer;");
export const disabledItem = /*#__PURE__*/css("cursor:auto;");
export const mobileItem = /*#__PURE__*/css("height:", ENTRY_MOBILE_HEIGHT, "px;", Cell, "{padding:0 10px;}@media all and (max-width:400px){", Cell, "{padding:0 8px;}}");
export const Heading = /*#__PURE__*/styled("h6", {
  target: "ecxvboh2"
})("font-size:10px;opacity:0.23;margin:0;margin-bottom:4px;padding:0;font-weight:300;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;");
export const Text = /*#__PURE__*/styled("p", {
  target: "ecxvboh3"
})("margin:0;padding:0;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;@media all and (max-width:400px){font-size:12px;}");