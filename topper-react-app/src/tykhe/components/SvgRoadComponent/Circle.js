function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

/* eslint-disable react/prop-types */
import React, { memo } from 'react';
import bowser from 'bowser';
import { getColor } from './utils';
var isRetardedBrowser = bowser.msie || bowser.msedge;

function Circle(_ref) {
  var _ref$coordinates = _slicedToArray(_ref.coordinates, 2),
      y = _ref$coordinates[0],
      x = _ref$coordinates[1],
      WinningHand = _ref.WinningHand,
      CardHandValue = _ref.CardHandValue,
      isBankerPair = _ref.isBankerPair,
      isPlayerPair = _ref.isPlayerPair,
      style = _ref.style,
      className = _ref.className,
      isNaturalHand = _ref.isNaturalHand,
      tieCount = _ref.tieCount,
      gameId = _ref.gameId;

  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: "1",
    height: "1",
    x: x,
    y: y,
    style: style,
    className: className,
    "data-value": CardHandValue,
    "data-winner": WinningHand,
    "data-tie-count": tieCount,
    "data-player-pair": isPlayerPair,
    "data-banker-pair": isBankerPair,
    "data-natural-hand": isNaturalHand
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10",
    fill: getColor(gameId, WinningHand)
  }), isBankerPair && /*#__PURE__*/React.createElement("circle", {
    cx: "5",
    cy: "7",
    r: "3",
    fill: getColor(gameId, 'Banker'),
    strokeWidth: "1.5",
    stroke: "#fff"
  }), isPlayerPair && /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "17",
    r: "3",
    fill: getColor(gameId, 'Player'),
    strokeWidth: "1.5",
    stroke: "#fff"
  }), /*#__PURE__*/React.createElement("text", {
    x: "50%",
    y: isRetardedBrowser ? 17 : '50%',
    textAnchor: "middle",
    dominantBaseline: "central",
    fontSize: "14",
    fill: "#fff"
  }, CardHandValue));
}

export default /*#__PURE__*/memo(Circle);