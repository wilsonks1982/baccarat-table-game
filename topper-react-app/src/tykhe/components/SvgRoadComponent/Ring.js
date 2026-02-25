function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

/* eslint-disable react/prop-types */
import React, { memo } from 'react';
import bowser from 'bowser';
import { BAC_COLORS } from '../../../tykhe/constants/es';
import { getColor } from './utils';
var isRetardedBrowser = bowser.msie || bowser.msedge;

function Ring(_ref) {
  var _ref$coordinates = _slicedToArray(_ref.coordinates, 2),
      y = _ref$coordinates[0],
      x = _ref$coordinates[1],
      WinningHand = _ref.WinningHand,
      isBankerPair = _ref.isBankerPair,
      isPlayerPair = _ref.isPlayerPair,
      isNaturalHand = _ref.isNaturalHand,
      tieCount = _ref.tieCount,
      style = _ref.style,
      className = _ref.className,
      gameId = _ref.gameId,
      _ref$textColor = _ref.textColor,
      textColor = _ref$textColor === void 0 ? '#000' : _ref$textColor;

  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: "1",
    height: "1",
    x: x,
    y: y,
    style: style,
    className: className,
    "data-winner": WinningHand,
    "data-tie-count": tieCount,
    "data-player-pair": isPlayerPair,
    "data-banker-pair": isBankerPair,
    "data-natural-hand": isNaturalHand
  }, isNaturalHand && /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "5",
    fill: BAC_COLORS.NATURAL_COLOR
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "8",
    fillOpacity: "0",
    strokeWidth: "3",
    stroke: getColor(gameId, WinningHand)
  }), tieCount && /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "10.5",
    width: "20",
    height: "3",
    transform: "translate(-5 12) rotate(-45)",
    fill: getColor(gameId, 'Tie')
  }), isBankerPair && /*#__PURE__*/React.createElement("circle", {
    cx: "5.5",
    cy: "7.5",
    r: "3",
    fill: getColor(gameId, 'Banker'),
    strokeWidth: "1.5",
    stroke: "#fff"
  }), isPlayerPair && /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "16.5",
    r: "3",
    fill: getColor(gameId, 'Player'),
    strokeWidth: "1.5",
    stroke: "#fff"
  }), /*#__PURE__*/React.createElement("text", {
    x: "50%",
    y: isRetardedBrowser ? 16 : '50%',
    textAnchor: "middle",
    dominantBaseline: "central",
    fontSize: "12",
    fill: textColor
  }, tieCount > 1 ? tieCount : ''));
}

export default /*#__PURE__*/memo(Ring);