import { css, keyframes } from "@emotion/react";
import styled from "@emotion/styled";

import { THEME as theme } from "../../constants/es";
import { hex2rgba } from "../../utils";
import { flexCenter } from "../styles";
import { DEFAULT_RADIUS_SIZE, RADIAL_OFFSET } from "./util";

const palette = theme.palette

const ANIMATION_DURATION = 0.2;
const TRANSITION_DURATION = 0.2;
const TRANSITION_DELAY = 0.2;
const OPACITY_TRANSITION_DURATION = ANIMATION_DURATION + TRANSITION_DURATION + TRANSITION_DELAY;

const scale = keyframes`
    50%{transform:scale(.9);}
`

const scaleAnimation = css`
    animation-name:${scale};
    animation-duration:${ANIMATION_DURATION}s;
`


// import { css, keyframes } from '@emotion/css';
// import styled from '@emotion/styled';
// import { hex2rgba } from '../../../utils/es';
// import { flexCenter } from '../styles';
// import { DEFAULT_RADIUS_SIZE, RADIAL_OFFSET } from './util';
// import { theme } from '../theme';
// var palette = theme.palette;
// var ANIMATION_DURATION = 0.2;
// var TRANSITION_DURATION = 0.2;
// var TRANSITION_DELAY = 0.2;
// var OPACITY_TRANSITION_DURATION = ANIMATION_DURATION + TRANSITION_DURATION + TRANSITION_DELAY;
// var scale = /*#__PURE__*/keyframes('50%{transform:scale(.9);}');
// var scaleAnimation = /*#__PURE__*/css('animation-name:', scale, ';animation-duration:', ANIMATION_DURATION, 's;');

// export var ChipContainer = /*#__PURE__*/styled('div', {
//   target: 'etkw6n50'
// })('z-index:1;transition-duration:', TRANSITION_DURATION, 's;', function (_ref) {
//   var isSelected = _ref.isSelected,
//       view = _ref.view;
//   return isSelected && (view === 'default' ? /*#__PURE__*/css('transform:translateY(-10px);') : scaleAnimation);
// }, ';', function (_ref2) {
//   var isSelected = _ref2.isSelected;
//   return isSelected && /*#__PURE__*/css('z-index:2;');
// });

export const ChipContainer = styled.div`
  z-index:1;
  transition-duration:${TRANSITION_DURATION}s;
  margin-right:6px;

  ${props => props.isSelected && (props.view === 'default') ?
    css`
      transform:translateY(-10px);
    `: scaleAnimation
  };


  ${props => props.isSelected && 
    css`z-index:2;`
  };

`

// export var RadialBackground = /*#__PURE__*/styled('div', {
//   target: 'etkw6n51'
// })('z-index:2;width:100%;height:100%;position:absolute;transition:background ', OPACITY_TRANSITION_DURATION, 's;background:', function (_ref3) {
//   var open = _ref3.open;
//   return open ? 'linear-gradient(to bottom, ' + hex2rgba(palette.background, 0) + ', ' + hex2rgba(palette.background, 0.8) + ')' : 'none';
// }, ';pointer-events:', function (_ref4) {
//   var open = _ref4.open;
//   return open ? 'all' : 'none';
// }, ';');

export const RadialBackground = styled.div`
  z-index:2;
  width:100%;
  height:100%;
  position:absolute;
  transition:background ${OPACITY_TRANSITION_DURATION}s;

  background: ${({open}) =>
    open ? 'linear-gradient(to bottom, ' + hex2rgba(palette.background, 0) + ', ' + hex2rgba(palette.background, 0.8) + ')' : 'none'
  };

  pointer-events: ${({open}) =>
    open ? 'all' : 'none'
  };

`

// export var RadialViewContainer = /*#__PURE__*/styled('div', {
//   target: 'etkw6n52'
// })('position:relative;z-index:2;', ChipContainer, '{position:absolute;transition-delay:', TRANSITION_DELAY, 's;transition-property:right,bottom;transition-timing-function:linear;}', function (_ref5) {
//   var _ref5$radius = _ref5.radius,
//       radius = _ref5$radius === undefined ? DEFAULT_RADIUS_SIZE : _ref5$radius,
//       open = _ref5.open;
//   return /*#__PURE__*/css('width:', radius * 2, 'px;&:before{z-index:1;opacity:', open ? 1 : 0, ';pointer-events:', open ? 'all' : 'none', ';transition:opacity ', OPACITY_TRANSITION_DURATION, 's;width:', radius * 2, 'px;height:', radius + RADIAL_OFFSET * 2, 'px;content:\'\';bottom:0;position:absolute;background:', palette.background, ';border-top-left-radius:', radius * 2, 'px;border-top-right-radius:', radius * 2, 'px;}');
// });

export const RadialViewContainer = styled.div`
  position:relative;
  z-index:2;

  ChipContainer {
    position:absolute;
    transition-delay:${TRANSITION_DELAY}s;
    transition-property:right,bottom;
    transition-timing-function:linear;
  };

  ${({radius = DEFAULT_RADIUS_SIZE, open }) =>
    css`
      width: ${radius * 2}px;

      &:before{
        z-index:1;
        opacity: ${open} ? 1 : 0;
        pointer-events: ${open} ? 'all' : 'none';
        transition:opacity ${OPACITY_TRANSITION_DURATION}s;
        width:${radius * 2}px;
        height:${radius + RADIAL_OFFSET * 2}px;
        content:\'\';
        bottom:0;
        position:absolute;
        background:${palette.background};
        border-top-left-radius:${radius * 2}px;
        border-top-right-radius:${radius * 2}px;
      }
    `};

`

// export var DefaultViewContainer = /*#__PURE__*/styled('div', {
//   target: 'etkw6n53'
// })('display:flex;flex-flow:row nowrap;', flexCenter, ';', ChipContainer, ':not(:last-child){margin-right:6px;}');


export const DefaultViewContainer = styled.div`
  display:flex;
  flex-flow:row nowrap;
  ${flexCenter};
` 

