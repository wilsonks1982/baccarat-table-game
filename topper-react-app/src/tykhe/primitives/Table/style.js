import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { SIZES } from '../../constants/es';
import { theme } from '../theme';
var palette = theme.palette,
    typography = theme.typography,
    tints = theme.tints;
var H_PADDING = 16;
var V_PADDING = SIZES.PADDING;
export var StyledTable = /*#__PURE__*/styled("table", {
  target: "e1fmye070"
})("font-size:12px;font-family:", typography.font, ",sans-serif;background:", palette.background, ";color:", palette.foreground, ";padding:0;tr{height:28px;padding:0;}th{font-weight:normal;text-align:center;}td,th{padding:0 ", H_PADDING, "px;}tr td{text-align:center;}tr td:first-child,tr th:first-child{text-align:left;}");
export var mobileStyles = /*#__PURE__*/css("thead{background-color:rgba(0,0,0,", tints.secondary, ");}tbody{td{padding:", V_PADDING, "px ", H_PADDING, "px;}}");