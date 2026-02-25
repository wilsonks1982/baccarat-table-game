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
  "defaultOn",
  "className",
  "style",
  "trackClassName",
  "trackColor",
  "knobClassName",
  "knobColor",
  "background",
  "borderColor",
  "borderAccent",
];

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
import { bool, func, object, string } from "prop-types";
import { cx } from "@emotion/css";
import { isNil } from "ramda";
import { Container, Track, Knob, containerOn, trackOn, knobOn } from "./style";
export var ToggleRP = /*#__PURE__*/ (function (_Component) {
  _inherits(ToggleRP, _Component);

  var _super = _createSuper(ToggleRP);

  function ToggleRP(props) {
    var _this;

    _classCallCheck(this, ToggleRP);

    _this = _super.call(this, props);

    _defineProperty(_assertThisInitialized(_this), "toggle", function () {
      _this.setState(function (state) {
        return {
          on: !state.on,
        };
      });
    });

    _this.state = {
      on: props.defaultOn,
    };
    return _this;
  }

  _createClass(ToggleRP, [
    {
      key: "render",
      value: function render() {
        var toggle = this.toggle,
          on = this.state.on;
        return this.props.children({
          on: on,
          toggle: toggle,
        });
      },
    },
  ]);

  return ToggleRP;
})(Component);
ToggleRP.propTypes = {
  defaultOn: bool,
};

var isControlled = function isControlled(_ref) {
  var on = _ref.on,
    onToggle = _ref.onToggle;
  return !isNil(on) && !isNil(onToggle);
};

var Toggle = function Toggle(_ref2) {
  var defaultOn = _ref2.defaultOn,
    className = _ref2.className,
    style = _ref2.style,
    trackClassName = _ref2.trackClassName,
    trackColor = _ref2.trackColor,
    knobClassName = _ref2.knobClassName,
    knobColor = _ref2.knobColor,
    background = _ref2.background,
    borderColor = _ref2.borderColor,
    borderAccent = _ref2.borderAccent,
    props = _objectWithoutProperties(_ref2, _excluded);

  return /*#__PURE__*/ React.createElement(
    ToggleRP,
    {
      defaultOn: defaultOn,
    },
    function (state) {
      var on = isControlled(props) ? props.on : state.on;
      var _props$onToggle = props.onToggle,
        onToggle =
          _props$onToggle === void 0 ? function () {} : _props$onToggle;
      var toggle = state.toggle;
      return /*#__PURE__*/ React.createElement(
        Container,
        {
          className: cx(_defineProperty({}, containerOn, on), className),
          style: _objectSpread(
            _objectSpread(
              _objectSpread({}, style),
              !isNil(background) && {
                background: background,
              }
            ),
            (!isNil(borderColor) || !isNil(borderAccent)) && {
              borderColor: on ? borderAccent : borderColor,
            }
          ),
          onClick: function onClick(e) {
            if (!isControlled(props)) {
              toggle();
            }

            if (onToggle) {
              e.target.checked = on;
              onToggle(e);
            }
          },
        },
        /*#__PURE__*/ React.createElement(Track, {
          className: cx(_defineProperty({}, trackOn, on), trackClassName),
          style: _objectSpread(
            {},
            !isNil(trackColor) && {
              background: trackColor,
            }
          ),
        }),
        /*#__PURE__*/ React.createElement(Knob, {
          className: cx(_defineProperty({}, knobOn, on), knobClassName),
          style: _objectSpread(
            {},
            !isNil(knobColor) && {
              background: knobColor,
            }
          ),
        })
      );
    }
  );
};

Toggle.propTypes = {
  defaultOn: bool,
  on: bool,
  onToggle: func,
  className: string,
  style: object,
  trackClassName: string,
  knobClassName: string,
  background: string,
  borderColor: string,
  borderAccent: string,
  trackColor: string,
  knobColor: string,
};
Toggle.defaultProps = {
  onToggle: function onToggle() {},
};
export default Toggle;
