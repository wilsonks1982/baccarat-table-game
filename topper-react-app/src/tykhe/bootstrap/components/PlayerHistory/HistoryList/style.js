import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { theme } from '../../../theme';
import { DAY_HEIGHT, TINTS, MARGIN } from '../../../constants/history';
const {
  typography
} = theme;
export const Container = /*#__PURE__*/styled("div", {
  target: "e1cmelby0"
})("width:100%;height:100%;flex-shrink:0;");
export const Wrapper = /*#__PURE__*/styled("div", {
  target: "e1cmelby1"
})("padding:0 16px;");
export const baseStyles = /*#__PURE__*/css("color:#fff;margin-top:", MARGIN, "px;font-family:", typography.font, ",sans;user-select:none;");
export const Label = /*#__PURE__*/styled("span", {
  target: "e1cmelby2"
})("margin:0;padding:0;font-weight:300;opacity:0.5;");
export const Value = /*#__PURE__*/styled("span", {
  target: "e1cmelby3"
})("margin-left:8px;");
export const Heading = /*#__PURE__*/styled("header", {
  target: "e1cmelby4"
})(baseStyles, ";margin-bottom:", MARGIN, "px;height:", DAY_HEIGHT, "px;display:flex;flex-flow:row nowrap;align-items:center;justify-content:space-between;position:relative;font-size:16px;padding:0 10px;div{text-align:center;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;}div:first-child{text-align:left;}div:last-child{text-align:right;}");
export const mobileHeading = /*#__PURE__*/css("background:rgba(255,255,255,", TINTS.ROW, ");div{width:33.33%;}", Label, "{font-size:10px;}", Value, "{font-size:12px;margin:0;display:block;}");