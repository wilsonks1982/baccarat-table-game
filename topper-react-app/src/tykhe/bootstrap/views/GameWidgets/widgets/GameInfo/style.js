import styled from '@emotion/styled';
import { hex2rgba } from '../../../../../utils';
import { theme } from '../../../../theme';
const {
  palette,
  tints
} = theme;
export const Container = /*#__PURE__*/styled("div", {
  target: "e18ryr7u0"
})("padding:0 16px;font-family:'Roboto';table{font-family:'Roboto';font-size:14px;width:100%;border:1px solid ", hex2rgba(palette.foreground, tints.divider), ";color:", palette.foreground, ";margin-bottom:16px;h4,h2{font-size:14px;font-weight:'bold';color:", palette.primaryContrast, ";padding:10px 0;margin:0;}p{margin:0;margin-bottom:10px;font-size:12px;}li,ul{font-size:12px;}thead{font-weight:bold;background-color:rgba(0,0,0,", tints.darker, ");}td{border:1px solid ", hex2rgba(palette.foreground, tints.divider), ";height:32px;padding:4px 10px;color:", palette.foreground, ";&:first-child{color:", palette.primaryContrast, ";}&:last-child{background-color:rgba(0,0,0,", tints.darker, ");}}@media all and (orientation:landscape){td{text-align:center;&:first-child{text-align:left;}}}@media all and (orientation:portrait){td{text-align:left;&:last-child{text-align:right;}}}}*{font-family:'Roboto';}");
export const Wrapper = /*#__PURE__*/styled("div", {
  target: "e18ryr7u1"
})("padding:10px;height:auto;");