var _excluded = [
  "align",
  "slideUp",
  "open",
  "showBackdrop",
  "onBackdropClick",
  "style",
  "className",
  "panelClassName",
  "panelStyle",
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

import React from "react";
import {
  bool,
  func,
  number,
  object,
  oneOf,
  oneOfType,
  string,
} from "prop-types";
import { cx } from "@emotion/css";
import Panel from "../Panel/Panel";
import {
  Backdrop,
  Container,
  backdropVisibleClassName,
  leftAlign,
  rightAlign,
  panel,
  closedStyleLeft,
  closedStyleRight,
  closedStyleTop,
} from "./style";
var closedStyleMap = {
  left: closedStyleLeft,
  right: closedStyleRight,
};
var classNameMap = {
  left: leftAlign,
  right: rightAlign,
};

var Drawer = function Drawer(props) {
  var align = props.align,
    slideUp = props.slideUp,
    open = props.open,
    showBackdrop = props.showBackdrop,
    onBackdropClick = props.onBackdropClick,
    style = props.style,
    className = props.className,
    panelClassName = props.panelClassName,
    panelStyle = props.panelStyle,
    panelProps = _objectWithoutProperties(props, _excluded);

  var closedClassName = slideUp ? closedStyleTop : closedStyleMap[align];
  var alignClassName = classNameMap[align];
  return /*#__PURE__*/ React.createElement(
    Container,
    {
      className: cx(className, alignClassName),
      style: style,
      "data-name": "drawer",
    },
    showBackdrop &&
      /*#__PURE__*/ React.createElement(Backdrop, {
        className: cx(_defineProperty({}, backdropVisibleClassName, open)),
        onClick: function onClick(e) {
          e.stopPropagation();
          onBackdropClick(e);
        },
        "data-name": "backdrop",
      }),
    /*#__PURE__*/ React.createElement(
      Panel,
      _extends({}, panelProps, {
        className: cx(
          panel,
          panelClassName,
          _defineProperty({}, closedClassName, !open)
        ),
        style: panelStyle,
      })
    )
  );
};

Drawer.propTypes = {
  open: bool,
  align: oneOf(["left", "right"]),
  slideUp: bool,
  showBackdrop: bool,
  onBackdropClick: func,
  className: string,
  style: object,
  // panel props
  width: oneOfType([string, number]),
  icon: oneOfType([string, object]),
  title: string,
  showHeader: bool,
  leftIcon: oneOfType([string, object]),
  onLeftIconClick: func,
  rightIcon: oneOfType([string, object]),
  onRightIconClick: func,
  panelClassName: string,
  panelStyle: object,
  headerClassName: string,
  headerStyle: object,
  bodyClassName: string,
  bodyStyle: string,
};
Drawer.defaultProps = {
  showBackdrop: true,
  onBackdropClick: function onBackdropClick() {},
};
export default Drawer;
