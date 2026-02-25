var _excluded = ["onClick"],
  _excluded2 = [
    "tooltip",
    "animate",
    "fillColor",
    "active",
    "onMouseEnter",
    "onMouseLeave",
  ],
  _excluded3 = ["targetRef"];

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

function ownKeys(object, enumerableOnly) {
  var keys = Object.keys(object);
  if (Object.getOwnPropertySymbols) {
    var symbols = Object.getOwnPropertySymbols(object);
    enumerableOnly &&
      (symbols = symbols.filter(function (sym) {
        return Object.getOwnPropertyDescriptor(object, sym).enumerable;
      })),
      keys.push.apply(keys, symbols);
  }
  return keys;
}

function _objectSpread(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = null != arguments[i] ? arguments[i] : {};
    i % 2
      ? ownKeys(Object(source), !0).forEach(function (key) {
          _defineProperty(target, key, source[key]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(
          target,
          Object.getOwnPropertyDescriptors(source)
        )
      : ownKeys(Object(source)).forEach(function (key) {
          Object.defineProperty(
            target,
            key,
            Object.getOwnPropertyDescriptor(source, key)
          );
        });
  }
  return target;
}

function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    obj[key] = value;
  }
  return obj;
}

function _objectWithoutProperties(source, excluded) {
  if (source == null) return {};
  var target = _objectWithoutPropertiesLoose(source, excluded);
  var key, i;
  if (Object.getOwnPropertySymbols) {
    var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
    for (i = 0; i < sourceSymbolKeys.length; i++) {
      key = sourceSymbolKeys[i];
      if (excluded.indexOf(key) >= 0) continue;
      if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
      target[key] = source[key];
    }
  }
  return target;
}

function _objectWithoutPropertiesLoose(source, excluded) {
  if (source == null) return {};
  var target = {};
  var sourceKeys = Object.keys(source);
  var key, i;
  for (i = 0; i < sourceKeys.length; i++) {
    key = sourceKeys[i];
    if (excluded.indexOf(key) >= 0) continue;
    target[key] = source[key];
  }
  return target;
}

import React, { Suspense, lazy } from "react";
import { string, arrayOf, shape, func, object, node, bool } from "prop-types";
import { Icon, Tooltip } from "../../primitives";
import { cx } from "@emotion/css";
import lobbyIcon from "./assets/lobby-icon.svg";
import arrowDown from "./assets/arrow-down.svg";
import {
  StyledHeader,
  Logo,
  TableName,
  Toolbar,
  LeftWrapper,
  spaceBetweenWrapper,
  RightWrapper,
  TableNameLimitsWrapper,
  LimitsWrapper,
  LimitsHeader,
  LimitsBody,
  LobbyButton,
  lobbyButtonIcon,
  LobbyButtonLabel,
  Label,
  createAnimated,
  highlighted,
  lobbyButtonEffect,
  ArrowWrapper,
  TipsButton,
  PayoutsContainer,
  openLimitsClassName,
  closeLimitsClassName,
} from "./style";
var Jackpot = /*#__PURE__*/ lazy(function () {
  return import("../Jackpot/Jackpot");
});
var iconStyle = {
  margin: "3px 7px",
  cursor: "pointer",
};

var showMiniLobbyArrow = function showMiniLobbyArrow(miniLobby) {
  return /*#__PURE__*/ React.createElement(
    ArrowWrapper,
    {
      miniLobby: miniLobby,
    },
    /*#__PURE__*/ React.createElement(Icon, {
      svg: arrowDown,
      size: 10,
      disabled: true,
    })
  );
};

var Header = function Header(_ref) {
  var logo = _ref.logo,
    tableName = _ref.tableName,
    icons = _ref.icons,
    background = _ref.background,
    limits = _ref.limits,
    style = _ref.style,
    className = _ref.className,
    onLobbyToggle = _ref.onLobbyToggle,
    showMiniLobby = _ref.showMiniLobby,
    lobbyButtonLabel = _ref.lobbyButtonLabel,
    showJackpot = _ref.showJackpot,
    jackpotProps = _ref.jackpotProps,
    showTips = _ref.showTips,
    _ref$tipsProps = _ref.tipsProps;
  _ref$tipsProps = _ref$tipsProps === void 0 ? {} : _ref$tipsProps;

  var onTipsClick = _ref$tipsProps.onClick,
    tipsProps = _objectWithoutProperties(_ref$tipsProps, _excluded);

  return /*#__PURE__*/ React.createElement(
    StyledHeader,
    {
      style: style,
      className: className,
    },
    /*#__PURE__*/ React.createElement(
      "div",
      null,
      /*#__PURE__*/ React.createElement(
        LeftWrapper,
        {
          background: background,
          className: logo && spaceBetweenWrapper,
        },
        logo &&
          /*#__PURE__*/ React.createElement(Logo, {
            style: {
              backgroundImage: "url(".concat(logo, ")"),
            },
          }),
        /*#__PURE__*/ React.createElement(
          TableNameLimitsWrapper,
          null,
          /*#__PURE__*/ React.createElement(TableName, null, tableName),
          /*#__PURE__*/ React.createElement(
            LimitsWrapper,
            null,
            /*#__PURE__*/ React.createElement(
              LimitsHeader,
              {
                "data-e2e": "limits",
                onClick: limits.onClick,
              },
              /*#__PURE__*/ React.createElement(
                Label,
                null,
                "".concat(limits.min, " - ").concat(limits.max)
              ),
              /*#__PURE__*/ React.createElement(
                Icon,
                typeof limits.icon === "string"
                  ? {
                      svg: limits.icon,
                    }
                  : limits.icon
              )
            )
          )
        )
      ),
      /*#__PURE__*/ React.createElement(
        LimitsBody,
        null,
        /*#__PURE__*/ React.createElement(
          PayoutsContainer,
          {
            className: cx(
              _defineProperty({}, openLimitsClassName, limits.isOpen),
              _defineProperty({}, closeLimitsClassName, !limits.isOpen)
            ),
          },
          limits.body
        )
      )
    ),
    showMiniLobby &&
      /*#__PURE__*/ React.createElement(
        LobbyButton,
        {
          className: cx(_defineProperty({}, lobbyButtonEffect, true)),
          "data-e2e": "lobby-button",
          onClick: function onClick() {
            return onLobbyToggle();
          },
        },
        /*#__PURE__*/ React.createElement(Icon, {
          className: lobbyButtonIcon,
          svg: lobbyIcon,
          size: 100,
          disabled: true,
        }),
        showMiniLobbyArrow(true),
        /*#__PURE__*/ React.createElement(
          LobbyButtonLabel,
          null,
          lobbyButtonLabel
        )
      ),
    showTips &&
      /*#__PURE__*/ React.createElement(
        TipsButton,
        {
          "data-e2e": "tips-button",
          onClick: onTipsClick,
        },
        /*#__PURE__*/ React.createElement(Icon, tipsProps)
      ),
    /*#__PURE__*/ React.createElement(
      Suspense,
      {
        fallback: null,
      },
      showJackpot && /*#__PURE__*/ React.createElement(Jackpot, jackpotProps)
    ),
    /*#__PURE__*/ React.createElement(
      RightWrapper,
      {
        background: background,
      },
      /*#__PURE__*/ React.createElement(
        Toolbar,
        null,
        icons.map(function (_ref2, index) {
          var tooltip = _ref2.tooltip,
            animate = _ref2.animate,
            fillColor = _ref2.fillColor,
            active = _ref2.active,
            _ref2$onMouseEnter = _ref2.onMouseEnter,
            _onMouseEnter =
              _ref2$onMouseEnter === void 0
                ? function () {}
                : _ref2$onMouseEnter,
            _ref2$onMouseLeave = _ref2.onMouseLeave,
            _onMouseLeave =
              _ref2$onMouseLeave === void 0
                ? function () {}
                : _ref2$onMouseLeave,
            icon = _objectWithoutProperties(_ref2, _excluded2);

          return /*#__PURE__*/ React.createElement(
            Tooltip,
            _extends({}, tooltip, {
              key: index,
            }),
            function (_ref3) {
              var _cx3;

              var targetRef = _ref3.targetRef,
                callbacks = _objectWithoutProperties(_ref3, _excluded3);

              return /*#__PURE__*/ React.createElement(
                Icon,
                _extends(
                  {
                    innerRef: targetRef,
                    className: cx(
                      ((_cx3 = {}),
                      _defineProperty(
                        _cx3,
                        createAnimated(fillColor),
                        !active && animate
                      ),
                      _defineProperty(_cx3, highlighted, active),
                      _cx3),
                      icon.className
                    ),
                    style: _objectSpread(
                      _objectSpread({}, iconStyle),
                      icon.style
                    ),
                    size: 26,
                  },
                  icon,
                  callbacks,
                  {
                    onMouseEnter: function onMouseEnter() {
                      _onMouseEnter();

                      callbacks.onMouseEnter();
                    },
                    onMouseLeave: function onMouseLeave() {
                      _onMouseLeave();

                      callbacks.onMouseLeave();
                    },
                  }
                )
              );
            }
          );
        })
      )
    )
  );
};

Header.propTypes = {
  background: string,
  logo: string,
  tableName: string,
  icons: arrayOf(
    shape({
      svg: string.isRequired,
      animate: bool,
      tooltip: object,
      onClick: func,
      active: bool,
    })
  ),
  limits: shape({
    svg: string,
    min: string,
    max: string,
    onClick: func,
    body: node,
  }),
  style: object,
  onLobbyToggle: func,
  showMiniLobby: bool,
  lobbyButtonLabel: string,
  showJackpot: bool,
  jackpotProps: object,
  showTips: bool,
  tipsProps: object,
};
Header.defaultProps = {
  icons: [],
  limits: {},
  onLobbyToggle: function onLobbyToggle() {},
  showJackpot: false,
};
export default Header;
