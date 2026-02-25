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

import React, { Fragment, forwardRef } from "react";
import { cx } from "@emotion/css";
import { string, bool, object } from "prop-types";
import { isNil } from "../../utils";
import Icon from "../Icon/Icon";
import {
  StyledButton,
  Label,
  iconClassName,
  disabledClassName,
  denseClassName,
  sparseClassName,
  flexClassName,
  transparentClassName,
  getButtonCusstomClassName,
  upperCaseLabel,
  ICON_SIZE,
  DENSE_ICON_SIZE,
  SPARSE_ICON_SIZE,
} from "./style";

var getIconSize = function getIconSize(_ref) {
  var dense = _ref.dense,
    sparse = _ref.sparse;

  switch (true) {
    case dense:
      return DENSE_ICON_SIZE;

    case sparse:
      return SPARSE_ICON_SIZE;

    default:
      return ICON_SIZE;
  }
};

var Button = forwardRef(function (_ref2, ref) {
  var _cx;

  var icon = _ref2.icon,
    label = _ref2.label,
    dense = _ref2.dense,
    sparse = _ref2.sparse,
    flex = _ref2.flex,
    transparent = _ref2.transparent,
    children = _ref2.children,
    background = _ref2.background,
    foreground = _ref2.foreground,
    primary = _ref2.primary,
    accent = _ref2.accent,
    uppercase = _ref2.uppercase,
    className = _ref2.className,
    style = _ref2.style,
    innerRef = _ref2.innerRef,
    props = _objectWithoutProperties(_ref2, [
      "icon",
      "label",
      "dense",
      "sparse",
      "flex",
      "transparent",
      "children",
      "background",
      "foreground",
      "primary",
      "accent",
      "uppercase",
      "className",
      "style",
      "innerRef",
    ]);

  return React.createElement(
    StyledButton,
    _extends({}, props, {
      innerRef: innerRef || ref,
      className: cx(
        ((_cx = {}),
        _defineProperty(_cx, disabledClassName, props.disabled),
        _defineProperty(_cx, denseClassName, dense),
        _defineProperty(_cx, sparseClassName, sparse),
        _defineProperty(_cx, transparentClassName, transparent),
        _defineProperty(_cx, flexClassName, flex),
        _defineProperty(
          _cx,
          getButtonCusstomClassName({
            background: background,
            foreground: foreground,
            primary: primary,
            accent: accent,
            transparent: transparent,
          }),
          primary || accent || background || foreground
        ),
        _cx),
        className
      ),
      style: style,
    }),
    isNil(children)
      ? React.createElement(
          Fragment,
          null,
          !isNil(icon) &&
            React.createElement(
              Icon,
              _extends(
                {
                  svg: icon,
                  size: getIconSize({
                    dense: dense,
                    sparse: sparse,
                  }),
                },
                {
                  className: iconClassName,
                }
              )
            ),
          !isNil(label) &&
            React.createElement(
              Label,
              {
                className: cx(_defineProperty({}, upperCaseLabel, uppercase)),
              },
              label
            )
        )
      : children
  );
});
Button.propTypes = {
  label: string,
  icon: string,
  disabled: bool,
  dense: bool,
  sparse: bool,
  flex: bool,
  transparent: bool,
  background: string,
  foreground: string,
  primary: bool,
  accent: bool,
  uppercase: bool,
  style: object,
  innerRef: object,
};
export default Button;
