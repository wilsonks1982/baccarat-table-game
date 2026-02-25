import styled, { css } from 'react-emotion';
import tinyColor from 'tinycolor2';
import { BACK, LAY } from '@ezugi/constants';
import { theme } from '../../../../../theme';
const {
  palette,
  tints
} = theme;
const stepsBorder = tinyColor(palette.primaryContrast).setAlpha(tints.lighter).toString();
export const blTableCss = /*#__PURE__*/css("table{thead{th{padding-left:8px;padding-right:8px;}}tbody{td:nth-child(2){width:auto;}span[data-bet-type=", BACK, "]{font-weight:bold;color:#75C2FD;}span[data-bet-type=", LAY, "]{font-weight:bold;color:#F694AA;}}}");
export const Container = /*#__PURE__*/styled("div", {
  target: "ei4ecra0"
})(({
  titleRowsPositions
}) => `
  height: 100%;
  position: relative;

  table {
    border-spacing: 0;
    width: 100%;
    th:nth-child(2), td:nth-child(2) {
      text-align: left;
      padding-left: 8px;
    }
    thead {
      background-color: rgba(0, 0, 0, ${tints.secondary});
      th {
        height: 32px;
        text-transform: lowercase;
        &:first-letter {
          text-transform: capitalize;
        }
        &:first-child, &:last-child {
          padding: 0;
        }
      }
    }
    tbody {
      tr:last-child {
        height: 28px;
        background-color: rgba(0, 0, 0, ${tints.secondary});
      }
      ${titleRowsPositions.map(i => `tr:nth-child(${i})`).join(', ')} {
        text-transform: uppercase;
        td {
          padding: 12px 8px;
          border-top: 1px solid ${stepsBorder};
        }
      }
      ${titleRowsPositions.map(i => `tr:nth-child(${i - 1})`).join(', ')} {
        td {
          padding-bottom: 12px;
        }
      }
      tr:nth-child(1) {
        td {
          border-top: 0;
        }
      }
      tr {
        height: auto;
        td:first-child {
          padding: 0;
          border-top: 0;
          width: 12px;
        }
        td:last-child {
          padding: 0;
          border-top: 0;
          width: 16px;
        }
      }
      td {
        padding: 4px 8px;
      }
      td:nth-child(2) {
        width: 45%;
      }
      td:not(:first-child) {
        white-space: nowrap;
      }
    }
  }
`);
export const Header = /*#__PURE__*/styled("div", {
  target: "ei4ecra1"
})("width:100%;height:90px;padding:4px 0;position:relative;display:flex;justify-content:space-between;");
export const CardsDisplay = /*#__PURE__*/styled("div", {
  target: "ei4ecra2"
})("display:flex;flex-flow:row;justify-content:flex-start;align-items:center;height:60%;width:100%;");
export const Cards = /*#__PURE__*/styled("svg", {
  target: "ei4ecra3"
})("flex:none;");
export const CardHandValue = /*#__PURE__*/styled("span", {
  target: "ei4ecra4"
})("font-size:14px;font-weight:500;line-height:16px;color:", palette.primaryContrast, ";padding-left:8px;");
export const CardHand = /*#__PURE__*/styled("span", {
  target: "ei4ecra5"
})("font-size:10px;line-height:11px;color:", palette.primaryContrast, ";margin-top:4px;");
export const Section = /*#__PURE__*/styled("div", {
  target: "ei4ecra6"
})("position:relative;background:rgba(255,255,255,0.07);width:49.5%;height:100%;display:inline-flex;flex-flow:column;justify-content:center;align-items:flex-start;padding:0 16px;");
export const WinnerFrame = /*#__PURE__*/styled("span", {
  target: "ei4ecra7"
})("position:absolute;width:auto;height:auto;top:4px;left:4px;bottom:4px;right:4px;border:1px solid ", palette.highlight, ";");