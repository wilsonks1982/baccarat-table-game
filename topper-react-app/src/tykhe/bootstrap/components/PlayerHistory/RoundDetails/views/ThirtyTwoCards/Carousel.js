function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

/* eslint-disable react/prop-types */
import React, { useRef, useState, useCallback } from 'react';
import { Card } from '@ezugi/primitives';
import CardShell from './CardShell';
const EMPTY_ARR = [];
const TOGGLE_WIDTH = 20;
const WIDTH = CardShell.WIDTH + TOGGLE_WIDTH * 2;
const {
  HEIGHT
} = CardShell;
export default function Carousel({
  cards = EMPTY_ARR,
  ...props
}) {
  const cursorDirty = useRef(false);
  const [cursor, setCursor] = useState(cards.length === 0 ? 0 : cards.length - 1);
  const withLeftToggle = cursor > 0;
  const withRightToggle = cursor < cards.length - 1;
  const updateCursor = useCallback(inc => {
    cursorDirty.current = true;
    setCursor(c => c + inc);
  }, []);
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    width: WIDTH,
    height: HEIGHT
  }, props), /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: `0 0 ${CardShell.WIDTH} ${CardShell.HEIGHT}`,
    width: CardShell.WIDTH,
    height: CardShell.HEIGHT,
    x: TOGGLE_WIDTH
  }, cards.length === 0 && /*#__PURE__*/React.createElement(CardShell, {
    inactive: true
  }), cards.map((card, i) => /*#__PURE__*/React.createElement(Card, {
    key: card.CardName,
    id: card.CardName,
    name: card.CardName,
    value: card.CardValue,
    x: CardShell.WIDTH * i - CardShell.WIDTH * cursor
  }))), /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    width: WIDTH,
    height: HEIGHT,
    stroke: "currentColor",
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    x: "0"
  }, withLeftToggle && /*#__PURE__*/React.createElement("g", {
    onClick: () => updateCursor(-1),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "15,15 10,25 15,35"
  }), /*#__PURE__*/React.createElement("rect", {
    width: "50%",
    height: "100%",
    fill: "transparent",
    stroke: "none"
  })), withRightToggle && /*#__PURE__*/React.createElement("g", {
    onClick: () => updateCursor(1),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("polyline", {
    points: `${WIDTH - 15},15 ${WIDTH - 10}, 25 ${WIDTH - 15}, 35`
  }), /*#__PURE__*/React.createElement("rect", {
    x: "50%",
    width: "50%",
    height: "100%",
    fill: "transparent",
    stroke: "none"
  }))));
}