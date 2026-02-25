var _excluded = ["progress", "totalTime", "label", "color", "state", "timeString", "timeLeft", "style", "className"];

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

/* eslint-disable react/prop-types */
import React, { memo } from 'react';
import { cx } from '@emotion/css';
import { Container, GameStatusLabel, progressBarAnimation, noProgressAnimation } from './style';

function ProgressBar(_ref) {
  var _cx;

  var progress = _ref.progress,
      totalTime = _ref.totalTime,
      label = _ref.label,
      color = _ref.color,
      state = _ref.state,
      timeString = _ref.timeString,
      timeLeft = _ref.timeLeft,
      style = _ref.style,
      className = _ref.className,
      props = _objectWithoutProperties(_ref, _excluded);

  return /*#__PURE__*/React.createElement(Container, _extends({
    style: _objectSpread({
      '--totalTime': "".concat(totalTime, "s"),
      '--remaining': Math.ceil(progress),
      '--color': color
    }, style),
    className: cx((_cx = {}, _defineProperty(_cx, progressBarAnimation, timeLeft > 0 && progress >= 0), _defineProperty(_cx, noProgressAnimation, progress < 0), _cx), className),
    "data-e2e": "progress-bar",
    "data-current-seconds": timeLeft,
    "data-round-status": state
  }, props), /*#__PURE__*/React.createElement(GameStatusLabel, null, /*#__PURE__*/React.createElement("span", null, progress < 0 ? '' : timeString), ' ', label));
}

export default /*#__PURE__*/memo(ProgressBar);