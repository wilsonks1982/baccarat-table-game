import styled, { css, keyframes } from 'react-emotion';
import { DESKTOP_CARD_SIZE } from '../CardsStack/constants/cardSizes';
export const ANIMATION_DURATION = 700;
export const slideInVerticalAnimation = /*#__PURE__*/keyframes("0%{transform:translateZ(-800px) rotateY(90deg);opacity:0;}54%{transform:translateZ(-160px) rotateY(87deg);opacity:1;}100%{transform:translateZ(0) rotateY(0);}");
export const slideInVerticalRotateAnimation = /*#__PURE__*/keyframes("0%{transform:translateZ(-800px) rotateY(90deg) rotateZ(0);opacity:0;}54%{transform:translateZ(-160px) rotateY(87deg) rotateZ(5deg);opacity:1;}100%{transform:translateZ(0) rotateY(-10deg) rotateZ(10deg);}");
export const slideInVerticalClassName = /*#__PURE__*/css("animation:", slideInVerticalAnimation, " ", ANIMATION_DURATION, "ms ease-out both;");
export const slideInVerticalRotateClassName = /*#__PURE__*/css("animation:", slideInVerticalRotateAnimation, " ", ANIMATION_DURATION, "ms ease-out both;");
export const CardContainer = /*#__PURE__*/styled("div", {
  target: "erpwvdq0"
})("width:", DESKTOP_CARD_SIZE.WIDTH, "px;height:", DESKTOP_CARD_SIZE.HEIGHT, "px;user-select:none;flex-shrink:0;box-sizing:border-box;> svg{width:100%;height:100%;}", slideInVerticalClassName);