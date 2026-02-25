function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }

import React from 'react';
import { isNil, mergeRight } from 'ramda';
import { func, number, object, oneOfType, string } from 'prop-types';
import Icon from '../Icon/Icon';
import { Center, Container, ICON_HEIGHT, Left, Right, Title, iconClassName } from './style';

var isObject = function isObject(x) {
  return x && _typeof(x) === 'object';
};

var Header = function Header(props) {
  var width = props.width,
      height = props.height,
      background = props.background,
      foreground = props.foreground,
      icon = props.icon,
      title = props.title,
      leftIcon = props.leftIcon,
      onLeftIconClick = props.onLeftIconClick,
      rightIcon = props.rightIcon,
      onRightIconClick = props.onRightIconClick,
      className = props.className,
      style = props.style;
  var commonIconProps = {
    className: iconClassName,
    size: ICON_HEIGHT,
    style: _objectSpread({}, !isNil(foreground) && {
      color: foreground,
      fill: foreground
    })
  };
  var leftIconProps = mergeRight(commonIconProps, isObject(leftIcon) ? leftIcon : {
    svg: leftIcon,
    onClick: onLeftIconClick
  });
  var centerIconProps = mergeRight(commonIconProps, isObject(icon) ? icon : {
    svg: icon
  });
  var rightIconProps = mergeRight(commonIconProps, isObject(rightIcon) ? rightIcon : {
    svg: rightIcon,
    onClick: onRightIconClick
  });

  var containerStyle = _objectSpread(_objectSpread(_objectSpread(_objectSpread(_objectSpread({}, style), !isNil(width) && {
    width: width
  }), !isNil(height) && {
    height: height
  }), !isNil(background) && {
    background: background
  }), !isNil(foreground) && {
    color: foreground,
    fill: foreground
  });

  return /*#__PURE__*/React.createElement(Container, {
    className: className,
    style: containerStyle
  }, /*#__PURE__*/React.createElement(Left, null, leftIcon && /*#__PURE__*/React.createElement(Icon, leftIconProps)), /*#__PURE__*/React.createElement(Center, null, icon && /*#__PURE__*/React.createElement(Icon, centerIconProps), /*#__PURE__*/React.createElement(Title, null, title)), /*#__PURE__*/React.createElement(Right, null, rightIcon && /*#__PURE__*/React.createElement(Icon, rightIconProps)));
};

Header.propTypes = {
  width: oneOfType([string, number]),
  height: oneOfType([string, number]),
  background: string,
  foreground: string,
  icon: oneOfType([string, object]),
  title: string,
  leftIcon: oneOfType([string, object]),
  onLeftIconClick: func,
  rightIcon: oneOfType([string, object]),
  onRightIconClick: func,
  className: string,
  style: object
};
export default Header;