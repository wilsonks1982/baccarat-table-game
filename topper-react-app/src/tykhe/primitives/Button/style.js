import { css } from '@emotion/css';
import styled from '@emotion/styled';
import { theme } from '../theme';


export var BUTTON_HEIGHT = 32;
export var BORDER_RADIUS = 8.5;
export var FONT_SIZE = 10;
export var FONT_WEIGHT = '900';
export var ICON_SIZE = 16;
export var DENSE_BUTTON_HEIGHT = 22;
export var DENSE_BORDER_RADIUS = 6;
export var DENSE_FONT_SIZE = 12;
export var DENSE_FONT_WEIGHT = 'bold';
export var DENSE_ICON_SIZE = 14;
export var SPARSE_BUTTON_HEIGHT = 36;
export var SPARSE_BORDER_RADIUS = 8;
export var SPARSE_FONT_SIZE = 14;
export var SPARSE_FONT_WEIGHT = 'bold';
export var SPARSE_ICON_SIZE = 18;
var palette = theme.palette;
var textStyles = /*#__PURE__*/css("font-family:Roboto;font-size:", FONT_SIZE, "px;font-weight:", FONT_WEIGHT, ";font-style:normal;font-stretch:normal;line-height:normal;letter-spacing:1px;text-align:center;color:", palette.primaryContrast, ";");
export var Label = /*#__PURE__*/styled("span", {
  target: "e1tkogqg0"
})("white-space:nowrap;text-overflow:ellipsis;overflow:hidden;max-width:calc(100% - ", ICON_SIZE, "px);");
var afterStyles = /*#__PURE__*/css("content:'';position:absolute;top:0;left:0;width:100%;height:100%;");
export var denseClassName = /*#__PURE__*/css("height:", DENSE_BUTTON_HEIGHT, "px;border-radius:", DENSE_BORDER_RADIUS, "px;font-size:", DENSE_FONT_SIZE, "px;font-weight:", DENSE_FONT_WEIGHT, ";letter-spacing:normal;", Label, "{max-width:calc(100% - ", DENSE_ICON_SIZE, "px);}");
export var sparseClassName = /*#__PURE__*/css("height:", SPARSE_BUTTON_HEIGHT, "px;border-radius:", SPARSE_BORDER_RADIUS, "px;font-size:", SPARSE_FONT_SIZE, "px;font-weight:", SPARSE_FONT_WEIGHT, ";letter-spacing:normal;", Label, "{max-width:calc(100% - ", SPARSE_ICON_SIZE, "px);}");
export var flexClassName = /*#__PURE__*/css("width:auto;flex:auto;");
export var transparentClassName = /*#__PURE__*/css(":not(:active){:after{background:transparent !important;}}:not(:hover){background:transparent !important;border-color:", palette.primary, ";color:", palette.primary, ";fill:", palette.primary, ";svg{color:", palette.primary, ";fill:", palette.primary, ";}}");
export var StyledButton = /*#__PURE__*/styled("button", {
  target: "e1tkogqg1"
})("-webkit-appearance:button;-webkit-tap-highlight-color:transparent;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;position:relative;overflow:hidden;user-select:none;outline:none;border-width:1px;border-style:solid;border-color:transparent;border-radius:", BORDER_RADIUS, "px;color:", palette.primaryContrast, ";fill:", palette.primaryContrast, ";height:", BUTTON_HEIGHT, "px;padding:0 15px;", textStyles, ";:not([disabled]){cursor:pointer;}:active:not([disabled]){:after{", afterStyles, ";background:rgba(0,0,0,0.15);}}:hover:not(:active):not([disabled]){:after{", afterStyles, ";background:rgba(255,255,255,0.15);}}");
export var upperCaseLabel = /*#__PURE__*/css("text-transform:uppercase;");
export var iconClassName = /*#__PURE__*/css("> svg{color:", palette.primaryContrast, ";fill:", palette.primaryContrast, ";:hover{color:", palette.primaryContrast, ";fill:", palette.primaryContrast, ";}}");
export var disabledClassName = /*#__PURE__*/css("opacity:0.4;cursor:not-allowed;");
export var getButtonCusstomClassName = function getButtonCusstomClassName(_ref) {
  var foreground = _ref.foreground,
      background = _ref.background,
      primary = _ref.primary,
      accent = _ref.accent,
      transparent = _ref.transparent;
  var bgColor = primary ? palette.primary : accent ? palette.accent : background;
  var fgColor = primary ? palette.primaryContrast : accent ? palette.accentContrast : foreground;
  return /*#__PURE__*/css("background:", bgColor, ";color:", fgColor, ";svg{color:", fgColor, ";fill:", fgColor, ";:hover{color:", fgColor, ";fill:", fgColor, ";}}", transparent && "\n    :not(:hover) {\n      svg {\n        color: ".concat(bgColor, ";\n        fill: ").concat(bgColor, ";\n      }\n\n      border-color: ").concat(bgColor, ";\n      color: ").concat(bgColor, ";\n      fill: ").concat(bgColor, ";\n    }"), ";");
};