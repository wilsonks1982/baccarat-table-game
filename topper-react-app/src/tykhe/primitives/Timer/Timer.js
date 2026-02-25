var _excluded = ["format", "start", "end", "callback", "children"];

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

import React, { useState } from 'react';
import { isNil } from 'ramda';
import { func, number } from 'prop-types';
import { TimeFormat, TIME_PATTERNS, timeFormatPattern } from '../TimeFormat';
import { useInterval } from './utils';
/**
 * Component that displays time counter in hours:minutes AM/PM format
 * Can also receive render children
 */

var UPDATE_INTERVAL = 1000; // ms

var roundToZero = function roundToZero(ms) {
  return ms > 0 ? Math.floor : Math.ceil;
};

var parseMs = function parseMs(ms) {
  return {
    hours: roundToZero(ms)(ms / 3600000 % 24),
    minutes: roundToZero(ms)(ms / 60000 % 60),
    seconds: roundToZero(ms)(ms / 1000 % 60)
  };
};

var getStep = function getStep(start, end, ms) {
  return isNil(end) || start <= end ? ms + UPDATE_INTERVAL : ms - UPDATE_INTERVAL;
};

var Timer = function Timer(_ref) {
  var format = _ref.format,
      start = _ref.start,
      end = _ref.end,
      callback = _ref.callback,
      children = _ref.children,
      props = _objectWithoutProperties(_ref, _excluded);

  var _useState = useState(start * UPDATE_INTERVAL),
      _useState2 = _slicedToArray(_useState, 2),
      milliseconds = _useState2[0],
      setMilliseconds = _useState2[1];

  var interval;

  var setCounter = function setCounter() {
    var nextStep = getStep(start, end, milliseconds);

    if (!isNil(end) && nextStep === end * UPDATE_INTERVAL) {
      callback();
      interval.clear();
    }

    setMilliseconds(nextStep);
  };

  interval = useInterval(setCounter, UPDATE_INTERVAL);
  return /*#__PURE__*/React.createElement(TimeFormat, _extends({
    time: parseMs(milliseconds),
    milliseconds: milliseconds,
    format: format
  }, props), children);
};

Timer.propTypes = {
  format: timeFormatPattern,
  start: number,
  end: number,
  callback: func
};
Timer.defaultProps = {
  start: 0,
  format: "".concat(TIME_PATTERNS.HOURS, ":").concat(TIME_PATTERNS.MINUTES, ":").concat(TIME_PATTERNS.SECONDS),
  callback: function callback() {}
};
export default Timer;