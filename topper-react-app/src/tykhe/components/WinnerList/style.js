import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";


var HEADER_OFFSET = 40;
var keyframe = /*#__PURE__*/keyframes('from{transform:translate3d(0,var(--height),0);}to{transform:translate3d(0,-100%,0);}');
export var AnimationWrapper = /*#__PURE__*/styled('div', {
  target: 'erpvy8n0'
})('position:absolute;flex-shrink:0;width:100%;display:flex;justify-content:flex-start;flex-flow:column nowrap;animation-timing-function:linear;animation-fill-mode:forwards;will-change:transform;transform-style:preserve-3d;--height:0;--duration:0;');
export var animationClassName = /*#__PURE__*/css('animation-name:', keyframe, ';animation-duration:var(--duration);');
export var Container = /*#__PURE__*/styled('div', {
  target: 'erpvy8n1'
})('width:100%;text-transform:none;display:flex;justify-content:center;flex-flow:row nowrap;font-weight:normal;text-shadow:1px 1px 1px rgba(0,0,0,0.6);font-size:12px;position:relative;overflow:hidden;color:#dbdbdb;margin:0 10px;', function (_ref) {
  var isHandheld = _ref.isHandheld;
  return isHandheld && /*#__PURE__*/css('margin:12px 0 0 0;', AnimationWrapper, '{justify-content:center;}');
}, ' mask-image:linear-gradient(to top,rgba(0,0,0,0) 0%,rgba(0,0,0,1) 20%,rgba(0,0,0,1) 80%,rgba(0,0,0,0) 100%);');
export var rowClassName = /*#__PURE__*/css('padding:2px;max-width:100%;text-shadow:1px 1px 1px rgba(0,0,0,0.6);> span:first-child{margin-right:6px;}');
export var mobileRow = /*#__PURE__*/css('display:grid;grid-template-columns:repeat(2,1fr);grid-column-gap:6px;> span{&:first-child{text-align:right;margin-right:0;}&:nth-child(2){text-align:left;}}');
export var desktopClassName = /*#__PURE__*/css('position:absolute;left:0;top:40px;height:calc(100% - ', HEADER_OFFSET, 'px);max-width:300px;');
export var mobileClassName = /*#__PURE__*/css('max-width:60%;height:100%;min-height:auto;@media all and (orientation:landscape){max-width:30%;right:10px;margin:0 !important;position:absolute;}');
export var overflowClassName = /*#__PURE__*/css('white-space:nowrap;overflow:hidden;text-overflow:ellipsis;');