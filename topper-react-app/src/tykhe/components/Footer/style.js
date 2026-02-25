import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { SIZES } from '../../constants/es';
import { theme } from '../../bootstrap';
import { flexCenter, singleLine } from '../styles';
var palette = theme.palette,
    typography = theme.typography;
/* DESKTOP */

var LABEL_SIZE = 16;
var VALUE_SIZE = 16;
var BALANCE_LABEL_SIZE = 18;
/* MOBILE */

var MOBILE_PORTRAIT_LABEL_SIZE = 10;
var MOBILE_LANDSCAPE_LABEL_SIZE = 12;
var MOBILE_VALUE_SIZE = 12;
var PADDING = 10;
var fontStyles = /*#__PURE__*/css("font-family:", typography.font, ",sans-serif;font-style:normal;font-stretch:normal;line-height:normal;letter-spacing:normal;font-size:14px;");
export var StyledFooter = /*#__PURE__*/styled("footer", {
  target: "e1qkpxsh0"
})(fontStyles, ";background:", palette.background, ";color:", palette.foreground, ";display:flex;flex-flow:row nowrap;white-space:nowrap;justify-content:space-between;box-sizing:border-box;width:auto;height:", SIZES.FOOTER_DESKTOP_HEIGHT, "px;");
export var sparseFooterStyle = /*#__PURE__*/css("@media screen and (orientation:landscape){background:transparent;padding:0;position:absolute;width:100%;bottom:0;}");
export var sparseCenterWrapperStyle = /*#__PURE__*/css("@media screen and (orientation:landscape){> div{background:", palette.background, ";padding:0 ", PADDING, "px;}}");
export var mobileFooterStyle = /*#__PURE__*/css("justify-content:center;align-items:center;padding-left:", PADDING, "px;padding-right:", PADDING, "px;height:", SIZES.FOOTER_MOBILE_PORTRAIT_HEIGHT, "px;@media (orientation:landscape){height:", SIZES.FOOTER_MOBILE_LANDSCAPE_HEIGHT, "px;}");
export var Amount = /*#__PURE__*/styled("span", {
  target: "e1qkpxsh1"
})(fontStyles, ";", singleLine, ";color:", palette.primaryContrast, ";font-size:", VALUE_SIZE, "px;font-weight:500;align-items:center;display:flex;");
export var mobileAmountStyle = /*#__PURE__*/css("font-size:", MOBILE_VALUE_SIZE, "px;font-weight:bold;color:", palette.foreground, ";");
export var LeftWrapper = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh2"
})("font-weight:bold;display:flex;flex-wrap:nowrap;flex-grow:1;justify-content:flex-start;align-items:center;align-content:center;position:relative;left:0;padding-left:", PADDING, "px;box-sizing:border-box;");
export var RoundIdWrapper = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh3"
})("display:flex;flex-wrap:nowrap;font-size:", typography.size, "px;");
export var CenterWrapper = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh4"
})("display:flex;flex-wrap:nowrap;flex-grow:2;align-items:center;justify-content:space-around;box-sizing:border-box;");
export var mobileCenterWrapperStyle = /*#__PURE__*/css("width:100%;height:100%;justify-content:space-between;flex-shrink:0;flex-grow:0;flex-basis:100%;");
export var BalanceWrapper = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh5"
})("max-width:33%;display:flex;flex-wrap:nowrap;justify-content:flex-start;align-items:center;align-content:center;");
export var mobileBalanceWrapperStyle = /*#__PURE__*/css("color:", palette.foreground, ";flex-flow:column nowrap;justify-content:center;align-items:flex-start;height:100%;max-width:initial;@media (orientation:landscape){flex-flow:row nowrap;align-items:center;> span:first-child{margin-right:8px;}}");
export var balanceButtonClassName = /*#__PURE__*/css(fontStyles, ";font-size:", BALANCE_LABEL_SIZE, "px;font-weight:500;border-radius:2px;padding-right:5px;padding-left:7px;margin-right:4px;");
var balanceLabelCommon = /*#__PURE__*/css("display:flex;", flexCenter, ";", fontStyles, ";color:", palette.foreground, ";border-radius:2px;background-origin:border-box;background-clip:content-box,border-box;");
export var DesktopBalanceLabel = /*#__PURE__*/styled("span", {
  target: "e1qkpxsh6"
})(balanceLabelCommon, ";font-size:", BALANCE_LABEL_SIZE, "px;font-weight:500;padding-right:5px;padding-left:7px;margin-right:4px;");
export var MobileBalanceLabel = /*#__PURE__*/styled("span", {
  target: "e1qkpxsh7"
})(balanceLabelCommon, ";font-size:", MOBILE_PORTRAIT_LABEL_SIZE, "px;font-weight:bold;text-align:left;border:none;display:flex;justify-content:flex-start;padding:0;margin:0;@media (orientation:landscape){font-size:", MOBILE_LANDSCAPE_LABEL_SIZE, "px;}");
export var BalanceCurrSign = /*#__PURE__*/styled("span", {
  target: "e1qkpxsh8"
})("padding-right:5px;");
export var TotalBetWrapper = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh9"
})("height:23px;max-width:33%;display:flex;flex-wrap:nowrap;justify-content:flex-start;align-items:center;align-content:center;");
export var mobileTotalBetWrapperStyle = /*#__PURE__*/css("height:100%;flex-flow:column wrap;justify-content:center;align-items:flex-end;text-align:right;color:", palette.foreground, ";max-width:initial;@media (orientation:landscape){flex-flow:row;align-items:center;> span:first-child{margin-right:8px;}}");
export var TotalBetLabel = /*#__PURE__*/styled("span", {
  target: "e1qkpxsh10"
})("font-size:", LABEL_SIZE, "px;font-weight:500;margin-right:4px;");
export var mobileTotalBetLabelStyle = /*#__PURE__*/css("font-size:", MOBILE_PORTRAIT_LABEL_SIZE, "px;font-weight:bold;display:flex;justify-content:flex-end;margin:0;@media (orientation:landscape){font-size:", MOBILE_LANDSCAPE_LABEL_SIZE, "px;}");
export var LastWinWrapper = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh11"
})(fontStyles, ";font-size:", LABEL_SIZE, "px;font-weight:500;height:23px;max-width:33%;display:flex;flex-wrap:nowrap;", flexCenter, ";align-content:flex-start;");
export var LastWinLabel = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh12"
})("font-size:", LABEL_SIZE, "px;font-weight:500;margin-right:4px;");
export var RightWrapper = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh13"
})("display:flex;flex-wrap:nowrap;flex-grow:1;justify-content:flex-end;align-items:center;text-align:right;position:relative;right:0;padding-right:", PADDING, "px;box-sizing:border-box;");
export var ClockWrapper = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh14"
})("font-size:", typography.size, "px;display:flex;align-items:flex-end;margin-right:9px;");
export var TimerWrapper = /*#__PURE__*/styled("div", {
  target: "e1qkpxsh15"
})("font-size:", typography.size, "px;display:flex;align-items:flex-end;");
export var TotalBetJackpot = /*#__PURE__*/styled(Amount, {
  target: "e1qkpxsh16"
})("padding:4px;max-height:100%;border-radius:2px;display:inline-flex;align-items:center;margin-left:4px;border:1px solid ", palette.highlight, ";color:", palette.highlight, ";height:20px;svg{height:16px;}");
export var mobileJackpotClassName = /*#__PURE__*/css("font-size:inherit;height:16px;svg{height:12px;}");