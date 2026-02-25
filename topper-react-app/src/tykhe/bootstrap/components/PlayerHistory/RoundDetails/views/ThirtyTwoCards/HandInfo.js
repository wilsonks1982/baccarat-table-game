function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

/* eslint-disable react/prop-types */
import React from 'react';
const HEIGHT = 26;
const WIDTH = 72;
const FILL_COLOR = '#ffb300';
export default function HandInfo({
  label,
  value,
  ...props
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    width: WIDTH,
    height: HEIGHT
  }, props), /*#__PURE__*/React.createElement("text", {
    fill: "currentColor",
    textAnchor: "middle",
    x: "50%",
    y: "8",
    fontSize: "10",
    "transform-origin": "center",
    style: {
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement("tspan", {
    x: "50%"
  }, label), /*#__PURE__*/React.createElement("tspan", {
    x: "50%",
    dy: "14",
    fontSize: "12",
    fill: FILL_COLOR
  }, value)));
}