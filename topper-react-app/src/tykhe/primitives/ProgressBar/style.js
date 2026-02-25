import { keyframes, css } from '@emotion/css';
import styled from '@emotion/styled';
import bowser from 'bowser';
import { theme } from '../theme';

var palette = theme.palette;
export var HEIGHT = 30;
var progressBarKeyframe = /*#__PURE__*/keyframes("from{transform:scaleX(var(--remaining));}to{transform:scaleX(0);}");
export var progressBarAnimation = /*#__PURE__*/css("&::before{", bowser.firefox ? "\n    transform: scaleX(var(--remaining));\n    transition: background-color 1s linear, transform 1s linear;\n    " : "\n    animation: ".concat(progressBarKeyframe, " var(--totalTime) linear;\n    "), "}");
export var noProgressAnimation = /*#__PURE__*/css("&::before{animation:none;transform:scaleX(1);}");
export var Container = /*#__PURE__*/styled("div", {
  target: "efrk9000"
})("--remaining:1;--totalTime:10s;height:", HEIGHT, "px;position:relative;overflow:hidden;background:", palette.primary, ";color:", palette.primaryContrast, ";fill:", palette.primaryContrast, ";display:flex;justify-content:center;align-items:center;font-size:14px;font-weight:bold;text-transform:uppercase;transition:color 0.27s linear,transform 0.27s linear;border-radius:8px;&:before{transform-origin:left;will-change:transform;position:absolute;top:0;left:0;right:0;bottom:0;content:'';width:100%;background-color:var(--color);", bowser.firefox ? "\n    transform: scaleX(1);\n    transition: background-color 1s linear, transform 0s 1s linear;\n    " : "\n    transform: scaleX(0);\n    transition: background-color 1s linear, transform var(--totalTime) linear;\n    ", "}");
export var GameStatusLabel = /*#__PURE__*/styled("span", {
  target: "efrk9001"
})("position:relative;color:#fff;z-index:1;");