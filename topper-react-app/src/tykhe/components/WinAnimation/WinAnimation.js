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

import React from 'react';
import { range } from 'ramda';
import { cx } from '@emotion/css';
import StarIcon from './assets/Star.png';
import { Container, confettiAnimation, starClassName, STARS, CONFETTI } from './style';
import { getRandomInRange } from './util';

var getConfettiStyle = function getConfettiStyle() {
  var size = getRandomInRange(10, 20);
  return {
    top: getRandomInRange(-10, 60) + '%',
    left: getRandomInRange(5, 95) + '%',
    width: size + 'px',
    height: size + 'px'
  };
};

var getConfetti = function getConfetti() {
  return range(0, 20).map(function (_, i) {
    return React.createElement('img', {
      key: 'confetti-' + i,
      src: CONFETTI[i % 5].icon,
      style: getConfettiStyle(),
      className: cx(confettiAnimation, CONFETTI[i % 5].className)
    });
  });
};

var getStars = function getStars() {
  return range(0, 5).map(function (_, i) {
    return React.createElement('img', {
      key: 'star' + i,
      src: StarIcon,
      className: cx(starClassName, STARS[i])
    });
  });
};

var WinAnimation = function WinAnimation(props) {
  return React.createElement(Container, _extends({
    'data-name': 'win-animation'
  }, props), getStars(), getConfetti());
};

export default WinAnimation;