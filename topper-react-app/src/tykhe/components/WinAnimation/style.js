import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';

import CircleDotsIcon from './assets/CircleDots.png';
import CircleFillIcon from './assets/CircleFill.png';
import CircleStrokeIcon from './assets/CircleStroke.png';
import SquareIcon from './assets/Square.png';
import xIcon from './assets/X.png';
import { getRandomInRange } from './util';
var ANIMATION_DURATION = '3800'; // ms

var confettiKeyframes = /*#__PURE__*/keyframes('0%,30%{opacity:0;}50%{opacity:0.8;}100%{opacity:0;transform:translate(-50%,1000%) rotate(340deg);}');
var starKeyframeStart = '\n  0% {\n    opacity: 0;\n    transform: scale(0) translate(-50%, -50%) rotate(0deg);\n  }\n';
var star1Keyframe = /*#__PURE__*/keyframes(starKeyframeStart, ' 5%{opacity:0.7;}10%{opacity:1;}30%{opacity:1;transform:scale(0.8) translate(400%,-320%) rotate(65deg);}100%{opacity:0;transform:scale(0.8) translate(400%,-120%) rotate(210deg);}');
var star2Keyframe = /*#__PURE__*/keyframes(starKeyframeStart, ' 5%{opacity:1;}20%{opacity:1;transform:scale(1.1) translate(280%,-30%) rotate(115deg);}100%{opacity:0;transform:scale(1.1) translate(280%,270%) rotate(300deg);}');
var star3Keyframe = /*#__PURE__*/keyframes(starKeyframeStart, ' 5%{opacity:1;}20%{opacity:1;transform:scale(0.8) translate(450%,250%) rotate(35deg);}100%{opacity:0;transform:scale(0.8) translate(450%,550%) rotate(240deg);}');
var star4Keyframe = /*#__PURE__*/keyframes(starKeyframeStart, ' 5%{opacity:1;}20%{opacity:1;transform:scale(1) translate(-400%,-180%) rotate(90deg);}100%{opacity:0;transform:scale(1) translate(-400%,120%) rotate(280deg);}');
var star5Keyframe = /*#__PURE__*/keyframes(starKeyframeStart, ' 5%{opacity:1;}20%{opacity:1;transform:scale(0.8) translate(-460%,70%) rotate(175deg);}100%{opacity:0;transform:scale(0.8) translate(-460%,370%) rotate(360deg);}');
var star1 = /*#__PURE__*/css('animation:', star1Keyframe, ' ', ANIMATION_DURATION, 'ms forwards ease-in-out;');
var star2 = /*#__PURE__*/css('animation:', star2Keyframe, ' ', ANIMATION_DURATION, 'ms forwards ease-in-out;');
var star3 = /*#__PURE__*/css('animation:', star3Keyframe, ' ', ANIMATION_DURATION, 'ms forwards ease-in-out;');
var star4 = /*#__PURE__*/css('animation:', star4Keyframe, ' ', ANIMATION_DURATION, 'ms forwards ease-in-out;');
var star5 = /*#__PURE__*/css('animation:', star5Keyframe, ' ', ANIMATION_DURATION, 'ms forwards ease-in-out;');
export var STARS = [star1, star2, star3, star4, star5];

var generateConfettiClassName = function generateConfettiClassName() {
  return /*#__PURE__*/css('transform:rotate(', getRandomInRange(0, 360), 'deg) translate(-50%,-50%);');
};

export var CONFETTI = [{
  icon: CircleDotsIcon,
  className: generateConfettiClassName()
}, {
  icon: CircleFillIcon,
  className: generateConfettiClassName()
}, {
  icon: CircleStrokeIcon,
  className: generateConfettiClassName()
}, {
  icon: SquareIcon,
  className: generateConfettiClassName()
}, {
  icon: xIcon,
  className: generateConfettiClassName()
}];
export var starClassName = /*#__PURE__*/css('position:absolute;top:30%;left:50%;transform:scale(0) translate(-50%,-50%);opacity:0;width:30px;height:30px;');
export var confettiAnimation = /*#__PURE__*/css('animation:', confettiKeyframes, ' ', ANIMATION_DURATION, 'ms forwards ease-in;');
export var Container = /*#__PURE__*/styled('div', {
  target: 'e7cz7lg0'
})('width:100%;height:100%;position:fixed;top:0;left:0;overflow:hidden;z-index:1;user-select:none;pointer-events:none;img{position:absolute;opacity:0;}');