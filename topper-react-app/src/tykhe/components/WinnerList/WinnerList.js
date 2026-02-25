var _extends = Object.assign || function (target) {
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

function _objectWithoutProperties(obj, keys) {
  var target = {};

  for (var i in obj) {
    if (keys.indexOf(i) >= 0) continue;
    if (!Object.prototype.hasOwnProperty.call(obj, i)) continue;
    target[i] = obj[i];
  }

  return target;
}

function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value;
  }

  return obj;
}

import React, { useRef, useLayoutEffect } from 'react';
import bowser from 'bowser';
import { cx } from '@emotion/css';
import { shape, string, number, oneOfType, arrayOf, object } from 'prop-types';
import { Container, AnimationWrapper, rowClassName, mobileRow, overflowClassName, desktopClassName, mobileClassName, animationClassName } from './style';
var isHandheld = bowser.mobile || bowser.tablet; // eslint-disable-next-line

function rowRenderer(_ref) {
  var Nickname = _ref.Nickname,
      WinAmount = _ref.WinAmount,
      style = _ref.style;
  return React.createElement('div', {
    className: cx(rowClassName, _defineProperty({}, mobileRow, isHandheld)),
    key: Nickname + '-' + WinAmount,
    style: style
  }, React.createElement('span', {
    className: overflowClassName
  }, Nickname), React.createElement('span', null, WinAmount));
}

var WinnerList = function WinnerList(_ref2) {
  var list = _ref2.list,
      className = _ref2.className,
      speed = _ref2.speed,
      rest = _objectWithoutProperties(_ref2, ['list', 'className', 'speed']);

  var animationRef = useRef(null);
  useLayoutEffect(function () {
    var el = animationRef.current;

    // var _el$getBoundingClient = el.getBoundingClientRect(),
       var height = 300;

    // var _el$parentNode$getBou = el.parentNode.getBoundingClientRect(),
        var parentHeight = 350;

    var animationDuration = Math.round((height + parentHeight) / speed);
    el.style.setProperty('--height', parentHeight + 'px');
    el.style.setProperty('--duration', animationDuration + 's');
    el.classList.add(animationClassName);
    return function () {
      return el.classList.remove(animationClassName);
    };
  }, [list, speed]);
  return React.createElement(Container, _extends({}, rest, {
    isHandheld: isHandheld,
    'data-name': 'winner-list',
    className: cx(isHandheld ? mobileClassName : desktopClassName, className)
  }), React.createElement(AnimationWrapper, {
    innerRef: animationRef
  }, list.map(rowRenderer)));
};

WinnerList.propTypes = {
  list: arrayOf(shape({
    Nickname: string,
    WinAmount: oneOfType([string, number]),
    style: object
  })),

  /* Pixels per second */
  speed: number
};
WinnerList.defaultProps = {
  list: [],
  speed: 150
};
export default WinnerList;