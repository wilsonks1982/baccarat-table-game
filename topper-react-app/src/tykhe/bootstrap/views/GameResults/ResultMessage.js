import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import _objectWithoutProperties from "@babel/runtime/helpers/esm/objectWithoutProperties";

function _extends() {
  _extends =
    Object.assign ||
    function (target) {
      for (var i = 1; i < arguments.length; i++) {
        var source = arguments[i];

        for (var key in source) {
          if (Object.prototype.hasOwnProperty.call(source, key)) {
            target[key] = source[key];
          }
        }
      }

      return target;
    };

  return _extends.apply(this, arguments);
}

import React, { Suspense, lazy } from "react";
import { cx } from "@emotion/css";
import bowser from "bowser";
import {
  number,
  oneOfType,
  shape,
  string,
  bool,
  array,
  func,
  object,
} from "prop-types";

import config from "../../config";

import { WinnerList, WinAnimation } from "../../../components";

import {
  StyledAmount,
  ResultMessageContainer,
  mobileResultMessageContainerStyle,
  TipButton,
  desktopTipsButton,
  WinMessage,
  mobileAmountStyles,
  mobileWinMessageStyles,
  winnerListClassName,
} from "./style";

var isHandheld = bowser.mobile || bowser.tablet;

var ResultDisplay = lazy(
  config.components.ResultDisplay ||
    function () {
      return Promise.resolve({
        default: function _default() {
          return null;
        },
      });
    }
);
var SidebetsWinMessage = lazy(
  config.components.SidebetsWinMessage ||
    function () {
      return Promise.resolve({
        default: function _default() {
          return null;
        },
      });
    }
);

var ResultMessage = function ResultMessage(_ref) {
  var resultTitle = _ref.resultTitle,
    dealerName = _ref.dealerName,
    winAmount = _ref.winAmount,
    tipLabel = _ref.tipLabel,
    winningNumber = _ref.winningNumber,
    isWinner = _ref.isWinner,
    winnerList = _ref.winnerList,
    toggleTips = _ref.toggleTips,
    onTipsClick = _ref.onTipsClick,
    tipsEnabled = _ref.tipsEnabled,
    tipTheDealer = _ref.tipTheDealer,
    american = _ref.american,
    tipsStyle = _ref.tipsStyle,
    className = _ref.className,
    props = _objectWithoutProperties(_ref, [
      "resultTitle",
      "dealerName",
      "winAmount",
      "tipLabel",
      "winningNumber",
      "isWinner",
      "winnerList",
      "toggleTips",
      "onTipsClick",
      "tipsEnabled",
      "tipTheDealer",
      "american",
      "tipsStyle",
      "className",
    ]);

  return React.createElement(
    ResultMessageContainer,
    _extends({}, props, {
      className: cx(
        _defineProperty({}, mobileResultMessageContainerStyle, isHandheld),
        className
      ),
    }),
    isWinner && React.createElement(WinAnimation, null),
    React.createElement(
      Suspense,
      {
        fallback: null,
      },
      React.createElement(ResultDisplay, null)
    ),
    isWinner &&
      React.createElement(
        WinMessage,
        {
          className: cx(isHandheld && mobileWinMessageStyles),
          "data-name": "win-message",
        },
        winAmount.label,
        React.createElement(
          StyledAmount,
          {
            className: cx(isHandheld && mobileAmountStyles),
          },
          winAmount.value
        )
      ),
    isWinner &&
      React.createElement(
        Suspense,
        {
          fallback: null,
        },
        React.createElement(SidebetsWinMessage, null)
      ),
    isHandheld &&
      winnerList.length > 0 &&
      React.createElement(WinnerList, {
        className: winnerListClassName,
        "data-e2e": "result-message-winner-list",
        list: winnerList,
        speed: 150,
      }),
    tipsEnabled &&
      isWinner &&
      React.createElement(
        TipButton,
        {
          onClick: function onClick() {
            isHandheld ? toggleTips() : onTipsClick();
          },
          style: tipsStyle,
          className: cx(!isHandheld && desktopTipsButton),
        },
        tipTheDealer
      )
  );
};

var valueType = shape({
  currency: string,
  value: oneOfType([number, string]),
  sign: string,
  label: string,
});
ResultMessage.propTypes = {
  resultTitle: string,
  dealerName: string,
  winningNumber: number,
  isWinner: bool,
  winAmount: valueType,
  tipLabel: string,
  winnerList: array,
  toggleTips: func,
  onTipsClick: func,
  tipsEnabled: bool,
  tipTheDealer: string,
  american: bool,
  tipsStyle: object,
};
ResultMessage.defaultProps = {
  isWinner: false,
  winnerList: [],
  onTipsClick: function onTipsClick() {},
};
export default ResultMessage;
