import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { SIZES } from '../../constants/es';
import tinyColor from 'tinycolor2';
import { theme } from '../theme';
var palette = theme.palette,
    tints = theme.tints;
var BACKGROUND_COLOR = tinyColor(palette.background).setAlpha(tints.primary).toString();
var BORDER_COLOR = tinyColor(palette.foreground).setAlpha(tints.primary).toString();
export var ENTER_TIME = 100;
export var LEAVE_TIME = ENTER_TIME;
var fadeIn = /*#__PURE__*/keyframes("from{opacity:0}to{opacity:1}");
export var Container = /*#__PURE__*/styled("div", {
  target: "eyuz6sn0"
})("display:inline-block;position:fixed;padding:", SIZES.PADDING, "px;border-radius:8px;background-color:", BACKGROUND_COLOR, ";border:solid 1px ", BORDER_COLOR, ";color:#fff;z-index:20;user-select:none;opacity:1;animation:", fadeIn, " ", ENTER_TIME / 1000, "s linear 1;transition:opacity ", LEAVE_TIME / 1000, "s ", LEAVE_TIME / 1000 / 2, "s linear;");