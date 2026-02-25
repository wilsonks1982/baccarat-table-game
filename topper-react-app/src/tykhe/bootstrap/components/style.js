import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';

import tinyColor from 'tinycolor2';
import { theme } from '../../bootstrap';
const {
  palette,
  tints
} = theme;
const START_TIME = 0.4;
const LEAVE_TIME = 0.4;
export const pulseAnimation = /*#__PURE__*/keyframes("from{opacity:1}to{opacity:0}");
export const Container = /*#__PURE__*/styled("div", {
  target: "e1j53ba00"
})("position:absolute;top:0;display:flex;flex:1;justify-content:center;align-items:center;opacity:1;width:100%;height:100%;transition:transform 0.27s linear,opacity 0.27s linear;");
const configurationColor = tinyColor(palette.background).setAlpha(tints.primary).toString();
export const betToolbarBackgroundClassName = /*#__PURE__*/css("position:relative;&:before{content:'';background:", configurationColor, ";position:absolute;bottom:0;right:0;width:100%;height:100%;padding:20px;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:9px;opacity:1;transition:opacity 0.27s linear;}");
export const hiddenBetToolbarBackground = /*#__PURE__*/css("&:before{opacity:0;}");
export const Toolbar = /*#__PURE__*/styled("span", {
  target: "e1j53ba01"
})("opacity:0;pointer-events:all;");
export const hideToolbar = /*#__PURE__*/css("opacity:0;pointer-events:none;transition:opacity ", LEAVE_TIME, "s linear;*{pointer-events:none !important;}");
export const showToolbar = /*#__PURE__*/css("opacity:1;transition:opacity ", START_TIME, "s linear;");
export const progressBarClassName = /*#__PURE__*/css("margin:0 4px;");
export const pulsingProgressBarClassName = /*#__PURE__*/css("&:after{content:'';position:absolute;width:100%;height:100%;top:0;left:0;background:linear-gradient(to right,rgba(0,0,0,0.3) 0%,transparent 50%,rgba(0,0,0,0.3) 100%);opacity:1;animation:", pulseAnimation, " 1s ease infinite alternate;}");
export const trailingNMBProgressBarClassName = /*#__PURE__*/css();
export const chipSelectorClassName = /*#__PURE__*/css("margin:0px 0 0;");
export const callBetsToolbarClassName = /*#__PURE__*/css("margin:24px 0 12px;");
export const betToolbarClassName = /*#__PURE__*/css("display:flex;");
export const hiddenClassName = /*#__PURE__*/css("opacity:0;pointer-events:none;max-height:0;margin:0;transition:opacity 0.27s linear,max-height 0.01s 4s linear,margin 0.01s 4s linear;");
export const visibleClassName = /*#__PURE__*/css("opacity:1;max-height:100%;transition:opacity 0.27s linear;");
export const uiHiddenClassName = /*#__PURE__*/css("opacity:0;pointer-events:none;max-height:0;margin:0;transition:none;");
export const WidgetsWrapper = /*#__PURE__*/styled("div", {
  target: "e1j53ba02"
})("position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;");