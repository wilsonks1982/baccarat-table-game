var _excluded = ["hasLabel", "isActive", "animate", "className"];

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

/* eslint-disable max-len */
import React from 'react';
import { cx } from '@emotion/css';
import { bool } from 'prop-types';
import { StyledChip, isActiveClassName, chipBlinkAnimation } from './style';
import { ChipLabel } from './ChipLabel';
var FILL_COLOR = '#feb473';

var Chip = function Chip(_ref) {
  var _cx;

  var hasLabel = _ref.hasLabel,
      isActive = _ref.isActive,
      animate = _ref.animate,
      className = _ref.className,
      rest = _objectWithoutProperties(_ref, _excluded);

  return /*#__PURE__*/React.createElement(StyledChip, _extends({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    className: cx((_cx = {}, _defineProperty(_cx, isActiveClassName, isActive), _defineProperty(_cx, chipBlinkAnimation, animate && !isActive), _cx), className)
  }, rest), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    fill: "#171934"
  }), /*#__PURE__*/React.createElement("path", {
    fill: FILL_COLOR,
    d: "M7.72 4.08a9 9 0 0 0-3.41 3.25l1.81 1.1a6.86 6.86 0 0 1 2.61-2.49z",
    opacity: ".8"
  }), /*#__PURE__*/React.createElement("path", {
    fill: FILL_COLOR,
    d: "M5.12 11.87L3 11.85A.76.76 0 0 0 3 12a9 9 0 0 0 1.16 4.42l1.84-1A6.87 6.87 0 0 1 5.12 12z",
    opacity: ".8"
  }), /*#__PURE__*/React.createElement("path", {
    fill: FILL_COLOR,
    d: "M7.46 19.77A8.84 8.84 0 0 0 12 21v-2.12A6.91 6.91 0 0 1 8.53 18z",
    opacity: ".8"
  }), /*#__PURE__*/React.createElement("path", {
    fill: FILL_COLOR,
    d: "M15.27 18.06l1 1.86a9 9 0 0 0 3.41-3.25l-1.81-1.1a6.79 6.79 0 0 1-2.6 2.49z",
    opacity: ".8"
  }), /*#__PURE__*/React.createElement("path", {
    fill: FILL_COLOR,
    d: "M19.84 7.59L18 8.63a6.83 6.83 0 0 1 .88 3.37v.13h2.11A.76.76 0 0 0 21 12a8.9 8.9 0 0 0-1.16-4.41z",
    opacity: ".8"
  }), /*#__PURE__*/React.createElement("path", {
    fill: FILL_COLOR,
    d: "M16.54 4.23A8.84 8.84 0 0 0 12 3v2.12a6.92 6.92 0 0 1 3.47.94z",
    opacity: ".8"
  }), hasLabel && /*#__PURE__*/React.createElement(ChipLabel, null));
};

Chip.propTypes = {
  hasLabel: bool,
  animate: bool,
  isActive: bool
};
Chip.defaultProps = {
  hasLabel: false,
  animate: false,
  isActive: false
};
export { Chip };