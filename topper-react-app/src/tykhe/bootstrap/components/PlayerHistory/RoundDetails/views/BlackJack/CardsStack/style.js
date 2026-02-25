import styled, { css } from 'react-emotion';
import { hex2rgba } from '@ezugi/utils';
import { palette, typography } from '@ezugi/constants';
import SIZES from './constants/constants';
import { MOBILE_HEADER_HEIGHT_PORTRAIT, MOBILE_FOOTER_HEIGHT_PORTRAIT, MOBILE_BET_TOOLS_PORTRAIT } from './constants/mobile';
const RATIO = 9 / 16;
const PORTRAIT_SUBTRACTED_SPACE = MOBILE_HEADER_HEIGHT_PORTRAIT + MOBILE_FOOTER_HEIGHT_PORTRAIT + MOBILE_BET_TOOLS_PORTRAIT;
export const flexCenter = /*#__PURE__*/css("justify-content:center;align-items:center;");
const fontStyles = /*#__PURE__*/css("font-family:", typography.font, ",sans-serif;font-style:normal;font-stretch:normal;line-height:normal;letter-spacing:normal;");
export const Name = /*#__PURE__*/styled("div", {
  target: "e1fb7rf90"
})(fontStyles, ";text-align:center;font-size:", SIZES.DESKTOP_NAME_FONT_SIZE, "px;color:", palette.primaryContrast, ";margin-top:4px;max-width:250px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;");
export const cardsContainerStyle = /*#__PURE__*/css("display:flex;flex-flow:column nowrap;padding:8px 12px;border-radius:0 12px 12px 0;background-color:", hex2rgba(palette.background, 0.7), ";width:fit-content;");
export const DealerCardsContainer = /*#__PURE__*/styled("div", {
  target: "e1fb7rf91"
})(cardsContainerStyle, ";");
export const UserCardsContainer = /*#__PURE__*/styled("div", {
  target: "e1fb7rf92"
})(cardsContainerStyle, ";", Name, "{color:", palette.highlight, ";}");
export const Wrapper = /*#__PURE__*/styled("div", {
  target: "e1fb7rf93"
})("display:flex;flex-flow:row nowrap;justify-content:right;align-items:center;");
export const TotalSumWrapper = /*#__PURE__*/styled("div", {
  target: "e1fb7rf94"
})(fontStyles, ";font-size:", SIZES.DESKTOP_TOTALSUM_FONT_SIZE, "px;font-weight:bold;display:inline-flex;", flexCenter, ";flex-flow:column nowrap;align-items:flex-start;align-content:center;box-sizing:border-box;flex-shrink:0;min-width:", SIZES.DESKTOP_TOTALSUM_WIDTH, "px;height:", SIZES.DESKTOP_TOTALSUM_HEIGHT, "px;border-radius:0 4px 4px 0;color:", palette.primaryContrast, ";");
export const TotalSumAmount = /*#__PURE__*/styled("div", {
  target: "e1fb7rf95"
})("width:100%;text-align:center;");
const TOTALSUM_PADDING = /*#__PURE__*/css("padding:2px 4px");
export const totalSumWithLabelStyle = /*#__PURE__*/css("text-align:left;", TOTALSUM_PADDING, ";");
export const TotalSumLabel = /*#__PURE__*/styled("div", {
  target: "e1fb7rf96"
})(TOTALSUM_PADDING, ";font-weight:normal;");
export const mobileTotalSumStyle = /*#__PURE__*/css("min-width:", SIZES.MOBILE_TOTALSUM_WIDTH, "px;height:", SIZES.MOBILE_TOTALSUM_HEIGHT, "px;font-size:", SIZES.MOBILE_TOTALSUM_FONT_SIZE, "px;");
export const CardsStackContainer = /*#__PURE__*/styled("div", {
  target: "e1fb7rf97"
})("display:inline-flex;flex-flow:row nowrap;padding:0;box-sizing:content-box;");
export const mobileGameContainerStyle = /*#__PURE__*/css("@media all and (orientation:landscape){top:12%;flex-flow:column nowrap;> div{padding:6px;}", UserCardsContainer, "{margin-top:6px;}}@media all and (orientation:portrait){top:initial;bottom:", MOBILE_FOOTER_HEIGHT_PORTRAIT, "px;flex-flow:row nowrap;width:100%;align-items:center;bottom:calc((100vh - ((100vw * ", RATIO, ") * 1.5) - ", PORTRAIT_SUBTRACTED_SPACE, "px) / 2);> div{padding:0;background-color:transparent;}", UserCardsContainer, "{margin-top:initial;}}");
export const GameContainer = /*#__PURE__*/styled("div", {
  target: "e1fb7rf98"
})("position:absolute;left:0;top:15%;display:flex;flex-flow:column nowrap;justify-content:space-around;padding:0;", UserCardsContainer, "{margin-top:16px;}");