function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

import React from 'react';
import { bool, func, number, object, oneOfType, string } from 'prop-types';
import { isNil } from 'ramda';
import Header from '../Header/Header';
import { Container, Body } from './style';

var Panel = function Panel(props) {
  var width = props.width,
      height = props.height,
      roundCorners = props.roundCorners,
      background = props.background,
      foreground = props.foreground,
      icon = props.icon,
      title = props.title,
      showHeader = props.showHeader,
      leftIcon = props.leftIcon,
      onLeftIconClick = props.onLeftIconClick,
      rightIcon = props.rightIcon,
      onRightIconClick = props.onRightIconClick,
      className = props.className,
      style = props.style,
      headerClassName = props.headerClassName,
      headerStyle = props.headerStyle,
      bodyClassName = props.bodyClassName,
      bodyStyle = props.bodyStyle,
      children = props.children;
  var headerProps = {
    background: background,
    foreground: foreground,
    icon: icon,
    title: title,
    leftIcon: leftIcon,
    onLeftIconClick: onLeftIconClick,
    rightIcon: rightIcon,
    onRightIconClick: onRightIconClick,
    className: headerClassName,
    style: headerStyle
  };

  var containerStyle = _objectSpread(_objectSpread(_objectSpread(_objectSpread(_objectSpread(_objectSpread({}, style), !isNil(width) && {
    width: width
  }), !isNil(height) && {
    height: height
  }), !isNil(background) && {
    background: background
  }), !isNil(foreground) && {
    color: foreground
  }), !isNil(roundCorners) && {
    borderRadius: roundCorners
  });

  return /*#__PURE__*/React.createElement(Container, {
    style: containerStyle,
    className: className,
    "data-name": "panel"
  }, showHeader && /*#__PURE__*/React.createElement(Header, headerProps), /*#__PURE__*/React.createElement(Body, {
    className: bodyClassName,
    style: _objectSpread(_objectSpread({}, bodyStyle), !showHeader && {
      height: '100%'
    })
  }, typeof children === 'function' ? children() : children));
};

Panel.propTypes = {
  width: oneOfType([string, number]),
  height: oneOfType([string, number]),
  roundCorners: string,
  background: string,
  foreground: string,
  icon: oneOfType([string, object]),
  title: string,
  showHeader: bool,
  leftIcon: oneOfType([string, object]),
  onLeftIconClick: func,
  rightIcon: oneOfType([string, object]),
  onRightIconClick: func,
  className: string,
  style: object,
  headerClassName: string,
  headerStyle: object,
  bodyClassName: string,
  bodyStyle: string
};
Panel.defaultProps = {
  showHeader: true
};
export default Panel;