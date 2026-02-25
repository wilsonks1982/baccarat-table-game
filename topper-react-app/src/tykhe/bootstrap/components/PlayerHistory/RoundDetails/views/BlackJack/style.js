import styled, { css } from 'react-emotion';
import { cardsContainerStyle } from './CardsStack/style';
const centerVertically = /*#__PURE__*/css("display:flex;flex-flow:column nowrap;justify-content:center;align-content:center;align-items:center;");
const section = /*#__PURE__*/css("background-color:#282b51;padding:7px 10px;margin-bottom:5px;");
export const Header = /*#__PURE__*/styled("header", {
  target: "eie1vtd0"
})(section, ";font-size:12px;line-height:16px;display:flex;");
export const HeaderColumn = /*#__PURE__*/styled("div", {
  target: "eie1vtd1"
})("flex:0 0 50%;");
export const DetailsSection = /*#__PURE__*/styled("section", {
  target: "eie1vtd2"
})(section, ";display:flex;justify-content:center;align-times:center;flex:1;align-items:center;flex-direction:column;");
export const DetailsWrapper = /*#__PURE__*/styled("div", {
  target: "eie1vtd3"
})("display:flex;");
export const Cards = /*#__PURE__*/styled("div", {
  target: "eie1vtd4"
})(cardsContainerStyle, ";background-color:transparent;");
const row = /*#__PURE__*/css("font-size:16px;line-height:16px;padding:10px;margin:7px;display:flex;justify-content:space-between;");
const rowBlock = /*#__PURE__*/css("text-align:center;min-height:30px;:first-child{flex-basis:15%;}:nth-child(2){text-align:left;flex-basis:20%;}:nth-child(3){flex-basis:35%;}:nth-child(4){flex-basis:15%;}:last-child{flex-basis:15%;}");
export const TableHeader = /*#__PURE__*/styled("div", {
  target: "eie1vtd5"
})(row, ";");
export const TableHeaderBlock = /*#__PURE__*/styled("div", {
  target: "eie1vtd6"
})(rowBlock, ";");
export const TableRow = /*#__PURE__*/styled("div", {
  target: "eie1vtd7"
})(row, ";");
export const TableRowBlock = /*#__PURE__*/styled("div", {
  target: "eie1vtd8"
})(rowBlock, ";", ({
  isUBJ
}) => isUBJ ? /*#__PURE__*/css(":first-child{text-align:left;flex-basis:15%;}:nth-child(2){flex-basis:35%;}:nth-child(3){flex-basis:25%;", centerVertically, ";}:last-child{flex-basis:25%;", centerVertically, ";}") :
/*#__PURE__*/
// non UBJ
css(":nth-child(3){flex-basis:35%;position:relative;> div{position:absolute;top:-30px;left:50%;transform:translateX(-50%) scale(0.5);}}"));
export const noTopMarginCSS = /*#__PURE__*/css("padding:0 10px;margin:0 7px;");
export const TableFooter = /*#__PURE__*/styled("div", {
  target: "eie1vtd9"
})("display:flex;padding:10px;margin:7px;");
export const Total = /*#__PURE__*/styled("div", {
  target: "eie1vtd10"
})(props => !props.subTotal && /*#__PURE__*/css("color:white;"), " flex-basis:50%;padding-left:4%;");
export const FooterValues = /*#__PURE__*/styled("div", {
  target: "eie1vtd11"
})("flex-basis:25%;text-align:center;");