function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

/* eslint-disable max-len */

/* eslint-disable react/prop-types */
import React from 'react';
import bowser from 'bowser';
const HEIGHT = 52;
const WIDTH = 36;
const LETTER_SPACING = -27;
const isIOSSafari = bowser.ios || bowser.safari;
export default function CardShell({
  label,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 144 208",
    width: WIDTH,
    height: HEIGHT
  }, props), /*#__PURE__*/React.createElement("path", {
    stroke: "currentColor",
    strokeWidth: "6",
    fill: "none",
    d: "M140,14v180c0,5.5-4.5,10-10,10H14c-5.5,0-10-4.5-10-10V14C4,8.5,8.5,4,14,4h116C135.5,4,140,8.5,140,14z"
  }), label && /*#__PURE__*/React.createElement("text", _extends({
    fill: "currentColor",
    textAnchor: "middle",
    letterSpacing: LETTER_SPACING
  }, isIOSSafari ? {
    y: 38,
    dominantBaseline: 'hanging'
  } : {
    y: '50%',
    dominantBaseline: 'central'
  }, {
    x: isIOSSafari ? '50%' : WIDTH * 2 + LETTER_SPACING / 2,
    fontSize: "120",
    transform: "scale(1 1.2)",
    "transform-origin": "center"
  }), label), children);
}
CardShell.WIDTH = WIDTH;
CardShell.HEIGHT = HEIGHT;