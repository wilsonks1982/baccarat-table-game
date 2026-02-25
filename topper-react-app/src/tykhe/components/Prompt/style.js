import { hex2rgba } from '../../utils';
import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import { theme } from '../../bootstrap';
const {
  palette,
  typography
} = theme;
const fadeIn = /*#__PURE__*/keyframes("from{opacity:0}to{opacity:1}");
export const Container = /*#__PURE__*/styled("div", {
  target: "eoy0i6c0"
})("background:", hex2rgba(palette.primary, 0.7), ";color:", palette.primaryContrast, ";display:flex;justify-content:center;align-content:center;align-items:center;position:absolute;right:0;top:0;width:100%;height:100%;overflow:auto;z-index:22;user-select:none;opacity:1;font-family:", typography.font, ",sans-serif;font-size:14px;animation:", fadeIn, " 0.3s linear 1;");
export const Wrapper = /*#__PURE__*/styled("div", {
  target: "eoy0i6c1"
})("border-radius:8px;background-color:", palette.background, ";box-shadow:0 24px 36px 0 ", hex2rgba(palette.background, 0.5), ";padding:16px;padding-bottom:24px;width:460px;max-width:70%;height:auto;max-height:50%;overflow:auto;");
export const Title = /*#__PURE__*/styled("div", {
  target: "eoy0i6c2"
})("text-align:center;font-size:20px;font-weight:bold;margin-bottom:16px;");
export const Description = /*#__PURE__*/styled("div", {
  target: "eoy0i6c3"
})("text-align:center;");
export const Actions = /*#__PURE__*/styled("div", {
  target: "eoy0i6c4"
})("display:flex;flex-flow:row nowrap;justify-content:center;align-items:center;width:auto;margin-top:24px;> button{margin:0 8px;flex:1;flex-shrink:0;max-width:50%;}");