var _excluded = ["size", "value", "displayValue", "selected", "showValue", "disabled", "onClick", "className", "color", "img", "offset", "perspective"];

function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { oneOfType, number, string, object, func, bool } from 'prop-types';
import bowser from 'bowser';

import { SIZES } from '../../constants';
import { theme } from '../../theme';
import { Container, hiddenChipTextClassName } from './style';

var palette = theme.palette;
var DEFAULT_CHIP_SIZE = SIZES.CHIP_SIZE || 40;
var DEFAULT_OFFSET = 1;
var BASE_FONT_SIZE = 4;
var CHIP_OFFSET = 0.25;
var CONTAINER_SIZE = 10; // chip viewBox

/**
 * Workaround for text rendering issues with fullscreen interaction
 */

var textRendering = bowser.safari || bowser.ios || bowser.chrome ? 'auto' : 'geometricPrecision';

var Chip = function Chip(_ref) {
  var size = _ref.size,
      value = _ref.value,
      displayValue = _ref.displayValue,
      selected = _ref.selected,
      showValue = _ref.showValue,
      disabled = _ref.disabled,
      onClick = _ref.onClick,
      className = _ref.className,
      color = _ref.color,
      img = _ref.img,
      offset = _ref.offset,
      perspective = _ref.perspective,
      rest = _objectWithoutProperties(_ref, _excluded);

  var _useState = useState(BASE_FONT_SIZE),
      _useState2 = _slicedToArray(_useState, 2),
      fontSize = _useState2[0],
      setFontSize = _useState2[1];

  var textNode = useRef(null);
  var maxSize = CONTAINER_SIZE - offset * 2;
  useEffect(function () {
    if (!textNode.current) return;
    var textLength = textNode.current.getComputedTextLength();
    var newFontSize = textLength > maxSize ? (BASE_FONT_SIZE / textLength * maxSize).toFixed(2) : BASE_FONT_SIZE;
    setFontSize(newFontSize);
  }, [value, displayValue, maxSize]);
  var handleOnClick = useCallback(function () {
    if (!disabled) {
      onClick();
    }
  }, [disabled, onClick]);
  var imageHeight = useMemo(function () {
    return perspective ? "calc(100% - ".concat(CHIP_OFFSET, "px)") : '100%';
  }, [perspective]);


  return /*#__PURE__*/React.createElement(Container, _extends({
    "data-e2e": "chip-".concat(value)
  }, rest, {
    width: size,
    height: size,
    style: _objectSpread(_objectSpread({}, selected && {
      filter: 'drop-shadow(0 0 10px #cb9434)'
    }), {}, {
      opacity: disabled ? 0.4 : 1,
      cursor: disabled ? 'auto' : 'pointer'
    }, rest.style),
    viewBox: "0 0 10 10",
    onClick: handleOnClick,
    "data-selected": selected,
    "data-value": value,
    "data-color": color,
    "data-disabled": disabled
  }), perspective && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("image", {
    y: CHIP_OFFSET * 3,
    height: imageHeight,
    width: "100%",
    xlinkHref: img,
    href: img
  }), /*#__PURE__*/React.createElement("image", {
    y: CHIP_OFFSET * 2,
    height: imageHeight,
    width: "100%",
    xlinkHref: img,
    href: img
  }), /*#__PURE__*/React.createElement("image", {
    y: CHIP_OFFSET,
    height: imageHeight,
    width: "100%",
    xlinkHref: img,
    href: img
  })), /*#__PURE__*/React.createElement("image", {
    height: imageHeight,
    width: "100%",
    xlinkHref: img,
    href: img
  }), showValue && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("text", {
    fill: "#000",
    x: "50%",
    y: "50%",
    ref: textNode,
    fontSize: fontSize,
    textRendering: textRendering,
    textAnchor: "middle",
    dominantBaseline: "central",
    lengthAdjust: "spacing"
  }, displayValue || value), /*#__PURE__*/React.createElement("text", {
    fontSize: BASE_FONT_SIZE,
    textRendering: textRendering,
    textAnchor: "middle",
    dominantBaseline: "central",
    lengthAdjust: "spacing",
    ref: textNode,
    className: hiddenChipTextClassName
  }, displayValue || value)));
};

Chip.propTypes = {
  showValue: bool,
  value: oneOfType([number, string]),
  color: string,
  img: string.isRequired,
  size: number,
  style: object,
  onClick: func,
  selected: bool,
  disabled: bool,
  perspective: bool,
  className: string,

  /* Used as display value (ex: if value would be formatted using AmountProvider) */
  displayValue: oneOfType([number, string]),

  /* Used for offsetting the chip border */
  offset: number
};
Chip.defaultProps = {
  showValue: true,
  onClick: function onClick() {},
  size: DEFAULT_CHIP_SIZE,
  color: palette.primary,
  selected: false,
  disabled: false,
  offset: DEFAULT_OFFSET
};
export default Chip;