import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { hex2rgba } from '../../utils';
import { theme } from '../theme';


var palette = theme.palette,
    typography = theme.typography;
export var ENTER_TIME = 300;
var fadeIn = /*#__PURE__*/keyframes("from{opacity:0}to{opacity:1}");
var flexCenter = /*#__PURE__*/css("justify-content:center;align-items:center;");
export var Container = /*#__PURE__*/styled("div", {
  target: "e1rh5wtt0"
})("background:", hex2rgba(palette.primary, 0.7), ";color:", palette.primaryContrast, ";display:flex;justify-content:center;align-content:center;align-items:center;text-align:center;position:absolute;right:0;top:0;height:100%;width:100%;z-index:21;user-select:none;opacity:1;font-family:", typography.font, ",sans-serif;font-size:14px;animation:", fadeIn, " ", ENTER_TIME / 1000, "s linear 1;");
export var Wrapper = /*#__PURE__*/styled("div", {
  target: "e1rh5wtt1"
})("border-radius:8px;background-color:", palette.background, ";box-shadow:0 24px 36px 0 ", hex2rgba(palette.background, 0.5), ";padding:12px 16px;min-width:300px;");
export var StyledImage = /*#__PURE__*/styled("div", {
  target: "e1rh5wtt2"
})("display:flex;", flexCenter, ";");
export var StyledTitle = /*#__PURE__*/styled("div", {
  target: "e1rh5wtt3"
})("text-align:center;font-size:20px;font-weight:bold;margin-bottom:16px;");
export var StyledDescription = /*#__PURE__*/styled("div", {
  target: "e1rh5wtt4"
})("text-align:center;");
export var ButtonsContainer = /*#__PURE__*/styled("div", {
  target: "e1rh5wtt5"
})("display:flex;flex-flow:row nowrap;justify-content:center;align-items:center;width:auto;margin-top:24px;> button{margin:0 8px;flex:1;flex-shrink:0;max-width:50%;}");