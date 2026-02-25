import { css } from '@emotion/css';
import { theme } from '../../theme';
const {
  palette
} = theme;
export const menuSize = /*#__PURE__*/css("width:calc(80% - 30px);@media all and (orientation:landscape){width:calc(50% - 105px);}");
export const openMenuClassName = /*#__PURE__*/css("box-shadow:-10px 0 30px 10px ", palette.background, ";");
export const isMenuClosedClassName = /*#__PURE__*/css("visibility:hidden;");
export const iconWithBadgeClassName = /*#__PURE__*/css("position:relative;&:after{content:'';position:absolute;top:-3px;right:-3px;width:10px;height:10px;border-radius:50%;background-color:", palette.highlight, ";}");