var _excluded = ["isWinner", "winningMessage", "amountDisplay", "className"];

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

import React from 'react';
import { bool, string } from 'prop-types';
import { cx } from '@emotion/css';
import { Bowser } from '../../primitives';
import WinAnimation from '../WinAnimation/WinAnimation';
import { Wrapper, WinningMessage, Amount, winnerClassName, mobileWrapperClassName } from './style';

var Winner = function Winner(_ref) {
  var isWinner = _ref.isWinner,
      winningMessage = _ref.winningMessage,
      amountDisplay = _ref.amountDisplay,
      className = _ref.className,
      rest = _objectWithoutProperties(_ref, _excluded);

  return /*#__PURE__*/React.createElement(Bowser, null, function (_ref2) {
    var _cx;

    var isHandheld = _ref2.isHandheld;
    return /*#__PURE__*/React.createElement(Wrapper, _extends({}, rest, {
      className: cx((_cx = {}, _defineProperty(_cx, winnerClassName, isWinner), _defineProperty(_cx, mobileWrapperClassName, isHandheld), _cx), className)
    }), isWinner && /*#__PURE__*/React.createElement(WinAnimation, null), /*#__PURE__*/React.createElement(WinningMessage, {
      dangerouslySetInnerHTML: {
        __html: winningMessage
      }
    }), /*#__PURE__*/React.createElement(Amount, null, amountDisplay));
  });
};

Winner.propTypes = {
  isWinner: bool,
  amountDisplay: string,
  winningMessage: string
};
export { Winner };