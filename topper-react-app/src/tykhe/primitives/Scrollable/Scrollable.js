var _excluded = ["style"],
  _excluded2 = ["useNativeOnMobile"];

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

import React, { forwardRef } from "react";
import { bool, number, object } from "prop-types";
import { Scrollbars } from "react-custom-scrollbars";
import Bowser from "../Bowser/Bowser";
import {
  Container,
  hThumb,
  vThumb,
  hTrack,
  vTrack,
  hThumbStyle,
  vThumbStyle,
  hTrackStyle,
  vTrackStyle,
} from "./style";

var renderEl = function renderEl(_ref, className, styleName) {
  var style = _ref.style,
    props = _objectWithoutProperties(_ref, _excluded);

  return /*#__PURE__*/ React.createElement(
    "div",
    _extends({}, props, {
      style: _objectSpread(_objectSpread({}, style), styleName),
      className: className,
    })
  );
};

var renderHThumb = function renderHThumb(props) {
  return renderEl(props, hThumb, hThumbStyle);
};

var renderVThumb = function renderVThumb(props) {
  return renderEl(props, vThumb, vThumbStyle);
};

var renderHTrack = function renderHTrack(props) {
  return renderEl(props, hTrack, hTrackStyle);
};

var renderVTrack = function renderVTrack(props) {
  return renderEl(props, vTrack, vTrackStyle);
};

var Scrollable = /*#__PURE__*/ forwardRef(function (_ref2, ref) {
  var useNativeOnMobile = _ref2.useNativeOnMobile,
    props = _objectWithoutProperties(_ref2, _excluded2);

  console.log(props);

  return /*#__PURE__*/ React.createElement(Bowser, null, function (_ref3) {
    var mobile = _ref3.mobile,
      tablet = _ref3.tablet;
    return useNativeOnMobile && (mobile || tablet)
      ? /*#__PURE__*/ React.createElement(Scrollbars, props)
      : /*#__PURE__*/ React.createElement(
          Container,
          null,
          /*#__PURE__*/ React.createElement(
            Scrollbars,
            _extends(
              {
                ref: ref,
                renderThumbHorizontal: renderHThumb,
                renderThumbVertical: renderVThumb,
                renderTrackHorizontal: renderHTrack,
                renderTrackVertical: renderVTrack,
              },
              props
            )
          )
        );
  });
});
Scrollable.propTypes = {
  useNativeOnMobile: bool,
  autoHide: bool,
  autoHideTimeout: number,
  autoHideDuration: number,
  hideTracksWhenNotNeeded: bool,
  style: object,
};
Scrollable.defaultProps = {
  useNativeOnMobile: true,
  autoHide: true,
  autoHideTimeout: 1000,
  autoHideDuration: 270,
  hideTracksWhenNotNeeded: true,
  style: {},
};
export default Scrollable;
