import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { theme } from '../theme';
var palette = theme.palette;
var SIZE = 30;
export var Container = /*#__PURE__*/styled("div", {
  target: "ee66ai00"
})("box-sizing:border-box;position:relative;display:flex;justify-content:center;align-items:center;width:auto;height:100%;overflow:hidden;background:", palette.primary, ";color:", palette.foreground, ";");
var button = /*#__PURE__*/css("cursor:pointer;width:", SIZE, "px;height:", SIZE, "px;flex:none;flex-shrink:0;background:", palette.primary, ";color:", palette.foreground, ";outline:none;border:none;margin:0;padding:0;display:flex;align-items:center;justify-content:center;:disabled{> *{opacity:0.5;}}");
export var Prev = /*#__PURE__*/styled("button", {
  target: "ee66ai01"
})(button, ";");
export var Next = /*#__PURE__*/styled("button", {
  target: "ee66ai02"
})(button, ";");
export var List = /*#__PURE__*/styled("ul", {
  target: "ee66ai03"
})("list-style:none;display:inline-flex;flex-flow:row nowrap;width:calc(100% - ", SIZE * 2, "px);height:", SIZE, "px;margin:0 8px;padding:0;overflow:hidden;");
export var Item = /*#__PURE__*/styled("li", {
  target: "ee66ai04"
})("display:inline-flex;width:100%;flex-shrink:0;justify-content:center;align-items:center;position:relative;left:0;transition:left 0.27s linear;");