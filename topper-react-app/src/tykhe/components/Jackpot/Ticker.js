var _excluded = ["value"],
    _excluded2 = ["currencySymbol", "useEasing", "separator", "duration", "decimal", "decimals", "delay"];

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

import React, { useEffect, useRef } from 'react';
import { string, number, bool } from 'prop-types';
import CountUp from 'react-countup';
import { StyledTicker } from './style';

var usePrevious = function usePrevious(_ref) {
  var value = _ref.value,
      duration = _ref.duration;
  var ref = useRef(value);
  useEffect(function () {
    setTimeout(function () {
      ref.current = value;
    }, duration * 1000);
  }, [value, duration]);
  return ref.current;
};

var Ticker = function Ticker(_ref2) {
  var value = _ref2.value,
      props = _objectWithoutProperties(_ref2, _excluded);

  var currencySymbol = props.currencySymbol,
      useEasing = props.useEasing,
      separator = props.separator,
      duration = props.duration,
      decimal = props.decimal,
      decimals = props.decimals,
      delay = props.delay,
      rest = _objectWithoutProperties(props, _excluded2);

  var previous = usePrevious({
    value: value,
    duration: duration
  });
  var countUpDuration = value < previous || previous === 0 ? 0.001 : duration;
  return /*#__PURE__*/React.createElement(CountUp, {
    start: previous,
    end: value,
    delay: delay,
    separator: separator,
    useEasing: useEasing,
    decimal: decimal,
    decimals: decimals,
    prefix: currencySymbol,
    duration: countUpDuration
  }, function (_ref3) {
    var countUpRef = _ref3.countUpRef;
    return /*#__PURE__*/React.createElement(StyledTicker, _extends({}, rest, {
      innerRef: countUpRef
    }));
  });
};

Ticker.propTypes = {
  currencySymbol: string,
  duration: number,
  value: number,
  separator: string,
  decimal: string,
  decimals: number,
  delay: number,
  useEasing: bool
};
Ticker.defaultProps = {
  currencySymbol: '',
  duration: 2,
  value: 0,
  separator: '.',
  decimal: ',',
  delay: 0,
  decimals: 1,
  useEasing: true
};
export { Ticker };