import { keyframes, css } from '@emotion/css';
import styled from '@emotion/styled';
import { theme } from '../../bootstrap';

var palette = theme.palette;
var overflow = /*#__PURE__*/css("text-overflow:ellipsis;overflow:hidden;");
export var Container = /*#__PURE__*/styled("section", {
  target: "e1qt7uxn0"
})("position:relative;display:flex;flex-direction:column;min-width:180px;height:70px;padding:7px 4px;margin-left:4px;background-image:linear-gradient(to right,#ffc86e,#feb473);align-items:center;justify-content:space-between;");
export var Heading = /*#__PURE__*/styled("h2", {
  target: "e1qt7uxn1"
})("margin:0;letter-spacing:4px;font-family:\"Roboto\",sans-serif;font-size:14px;font-weight:bold;text-align:center;color:", palette.background, ";padding:5px 20px;width:100%;", overflow, ";");
export var StyledTicker = /*#__PURE__*/styled("div", {
  target: "e1qt7uxn2"
})("width:100%;min-height:24px;padding:4px 0;border-radius:4px;background-color:", palette.background, ";text-align:center;font-size:18px;color:#fff;font-weight:bold;font-family:\"Roboto\",sans-serif;", overflow, ";");
export var StyledChip = /*#__PURE__*/styled("svg", {
  target: "e1qt7uxn3"
})("width:42px;height:42px;border-radius:50%;");
export var Wrapper = /*#__PURE__*/styled("div", {
  target: "e1qt7uxn4"
})("display:flex;flex-flow:column nowrap;justify-content:center;align-items:center;font-size:20px;font-weight:900;color:", palette.background, ";margin-bottom:10px;width:335px;padding:10px;border-radius:8px;background-image:linear-gradient(to right,#ffc86e,#feb473);");
export var mobileWrapperClassName = /*#__PURE__*/css("font-size:18px;width:200px;");
export var Amount = /*#__PURE__*/styled("div", {
  target: "e1qt7uxn5"
})("text-align:center;");
export var WinningMessage = /*#__PURE__*/styled("div", {
  target: "e1qt7uxn6"
})("word-break:break-word;text-align:center;white-space:normal;");
export var winnerClassName = /*#__PURE__*/css("font-size:24px;");
export var fadeInAndSlideOut = /*#__PURE__*/keyframes("0%{transform:translateY(300%);opacity:1;}90%{opacity:.5;}100%{opacity:0;transform:translateY(25%);}");
export var chipClassName = /*#__PURE__*/css("position:absolute;animation:", fadeInAndSlideOut, " 2s forwards linear;");
export var chipBlinkKeyFrames = /*#__PURE__*/keyframes("0%,100%{filter:none;}50%{filter:drop-shadow(0 0 10px #ffc86e);}");
export var chipBlinkAnimation = /*#__PURE__*/css("animation:", chipBlinkKeyFrames, " 1s 4 forwards ease-in-out;");
export var isActiveClassName = /*#__PURE__*/css("filter:drop-shadow(0 0 10px #ffc86e);");