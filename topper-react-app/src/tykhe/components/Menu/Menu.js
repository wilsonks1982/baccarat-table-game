function _typeof(obj) {
  "@babel/helpers - typeof";
  return (
    (_typeof =
      "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
        ? function (obj) {
            return typeof obj;
          }
        : function (obj) {
            return obj &&
              "function" == typeof Symbol &&
              obj.constructor === Symbol &&
              obj !== Symbol.prototype
              ? "symbol"
              : typeof obj;
          }),
    _typeof(obj)
  );
}

var _excluded = [
  "align",
  "links",
  "logo",
  "nickname",
  "greeting",
  "nameBeforeGreeting",
  "closeIcon",
  "onClose",
  "width",
  "open",
  "showHeader",
  "drawerClassName",
];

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

function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}

function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, descriptor.key, descriptor);
  }
}

function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  Object.defineProperty(Constructor, "prototype", { writable: false });
  return Constructor;
}

function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, {
    constructor: { value: subClass, writable: true, configurable: true },
  });
  Object.defineProperty(subClass, "prototype", { writable: false });
  if (superClass) _setPrototypeOf(subClass, superClass);
}

function _setPrototypeOf(o, p) {
  _setPrototypeOf =
    Object.setPrototypeOf ||
    function _setPrototypeOf(o, p) {
      o.__proto__ = p;
      return o;
    };
  return _setPrototypeOf(o, p);
}

function _createSuper(Derived) {
  var hasNativeReflectConstruct = _isNativeReflectConstruct();
  return function _createSuperInternal() {
    var Super = _getPrototypeOf(Derived),
      result;
    if (hasNativeReflectConstruct) {
      var NewTarget = _getPrototypeOf(this).constructor;
      result = Reflect.construct(Super, arguments, NewTarget);
    } else {
      result = Super.apply(this, arguments);
    }
    return _possibleConstructorReturn(this, result);
  };
}

function _possibleConstructorReturn(self, call) {
  if (call && (_typeof(call) === "object" || typeof call === "function")) {
    return call;
  } else if (call !== void 0) {
    throw new TypeError(
      "Derived constructors may only return object or undefined"
    );
  }
  return _assertThisInitialized(self);
}

function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  }
  return self;
}

function _isNativeReflectConstruct() {
  if (typeof Reflect === "undefined" || !Reflect.construct) return false;
  if (Reflect.construct.sham) return false;
  if (typeof Proxy === "function") return true;
  try {
    Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {})
    );
    return true;
  } catch (e) {
    return false;
  }
}

function _getPrototypeOf(o) {
  _getPrototypeOf = Object.setPrototypeOf
    ? Object.getPrototypeOf
    : function _getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
      };
  return _getPrototypeOf(o);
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

import React, { Component } from "react";
import { cx } from "@emotion/css";
import {
  bool,
  string,
  number,
  object,
  func,
  oneOf,
  oneOfType,
  arrayOf,
  shape,
} from "prop-types";
import { Drawer, List, Scrollable, Bowser } from "../../primitives";
import { close } from "../assets/icons";
import {
  Container,
  desktopDrawer,
  desktopDrawerClosed,
  mobileContainer,
  Header,
  desktopHeader,
  Greeting,
  Highlight,
  Heading,
  Logo,
  Widgets,
  panelHeader,
  noShadow,
  flexOne,
} from "./style";
var LIST_ITEM_HEIGHT = 40; // eslint-disable-next-line prefer-template

var getLogoStyle = function getLogoStyle(logo) {
  return {
    backgroundImage: "url(" + logo + ")",
  };
};

var Menu = /*#__PURE__*/ (function (_Component) {
  _inherits(Menu, _Component);

  var _super = _createSuper(Menu);

  function Menu() {
    var _this;

    _classCallCheck(this, Menu);

    _this = _super.call(this);

    _defineProperty(
      _assertThisInitialized(_this),
      "onScrollUpdate",
      function (_ref) {
        var clientHeight = _ref.clientHeight,
          scrollHeight = _ref.scrollHeight,
          top = _ref.top;
        var prevState = _this.state.canScroll;
        var nextState = top < 1 && clientHeight < scrollHeight;
        nextState !== prevState &&
          _this.setState({
            canScroll: nextState,
          });
      }
    );

    _this.state = {
      canScroll: true,
    };
    return _this;
  }

  _createClass(Menu, [
    {
      key: "render",
      value: function render() {
        var _this2 = this;

        var _this$props = this.props,
          align = _this$props.align,
          links = _this$props.links,
          logo = _this$props.logo,
          nickname = _this$props.nickname,
          greeting = _this$props.greeting,
          nameBeforeGreeting = _this$props.nameBeforeGreeting,
          closeIcon = _this$props.closeIcon,
          onClose = _this$props.onClose,
          width = _this$props.width,
          open = _this$props.open,
          showHeader = _this$props.showHeader,
          drawerClassName = _this$props.drawerClassName,
          drawerProps = _objectWithoutProperties(_this$props, _excluded);

          console.log(`links are,`)
          console.log(links)
        var canScroll = this.state.canScroll;
        return /*#__PURE__*/ React.createElement(
          Bowser,
          null,
          function (_ref2) {
            var _cx4;

            var isHandheld = _ref2.isHandheld;
            return /*#__PURE__*/ React.createElement(
              Drawer,
              _extends(
                {},
                drawerProps,
                {
                  open: open,
                  align: align,
                },
                
                isHandheld
                  ? {
                      rightIcon: closeIcon,
                      onRightIconClick: onClose,
                      width: width,
                      headerClassName: panelHeader,
                      panelClassName: drawerClassName,
                    }
                  : {
                      showBackdrop: false,
                      showHeader: showHeader,
                      rightIcon: closeIcon,
                      onRightIconClick: onClose,
                      className: cx(
                        desktopDrawer,
                        _defineProperty({}, desktopDrawerClosed, !open),
                        drawerClassName
                      ),
                      roundCorners: "10px",
                      headerClassName: panelHeader,
                    }
              ),
              /*#__PURE__*/ React.createElement(
                Container,
                {
                  className: cx(
                    _defineProperty({}, mobileContainer, isHandheld)
                  ),
                },
                /*#__PURE__*/ React.createElement(
                  Header,
                  {
                    className: cx(
                      _defineProperty({}, desktopHeader, !isHandheld)
                    ),
                  },
                  isHandheld &&
                    logo &&
                    /*#__PURE__*/ React.createElement(Logo, {
                      style: getLogoStyle(logo),
                    }),
                  isHandheld
                    ? /*#__PURE__*/ React.createElement(Heading, null, nickname)
                    : /*#__PURE__*/ React.createElement(
                        Greeting,
                        null,
                        !nameBeforeGreeting && [greeting, ", "],
                        /*#__PURE__*/ React.createElement(
                          Highlight,
                          null,
                          nickname
                        ),
                        nameBeforeGreeting && [", ", greeting.toLowerCase()]
                      )
                ),
                /*#__PURE__*/ React.createElement(
                  Widgets,
                  {
                    style: _objectSpread(
                      {},
                      !isHandheld && {
                        height: links.length * LIST_ITEM_HEIGHT,
                      }
                    ),
                    className: cx(
                      ((_cx4 = {}),
                      _defineProperty(_cx4, flexOne, isHandheld),
                      _defineProperty(_cx4, noShadow, !canScroll),
                      _cx4)
                    ),
                  },
                  /*#__PURE__*/ React.createElement(
                    Scrollable,
                    {
                      onUpdate: _this2.onScrollUpdate,
                    },
                    /*#__PURE__*/ React.createElement(List, {
                      itemStyle: {
                        padding: "0 10px 0 20px",
                        height: LIST_ITEM_HEIGHT,
                      },
                      items: links.map(function (l, i) {
                        l.id = i;
                        return l;
                      }),
                    })
                  )
                )
              )
            );
          }
        );
      },
    },
  ]);

  return Menu;
})(Component);

Menu.propTypes = {
  links: arrayOf(
    shape({
      icon: oneOfType([string, object]),
      label: string,
      onClick: func,
    })
  ),
  width: oneOfType([string, number]),
  align: oneOf(["left", "right"]),
  logo: string,
  nickname: string,
  greeting: string,
  nameBeforeGreeting: bool,
  closeIcon: oneOfType([string, object]),
  onClose: func,
  open: bool,
  showHeader: bool,
  drawerClassName: string,
};
Menu.defaultProps = {
  align: "right",
  closeIcon: close,
  onClose: function onClose() {},
  showHeader: false,
};
export default Menu;
