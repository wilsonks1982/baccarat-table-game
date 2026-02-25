import styled from '@emotion/styled';
import { theme } from '../theme';
import { HEADER_HEIGHT } from '../Header/style';
var palette = theme.palette,
    typography = theme.typography;
export var ICON_HEIGHT = 18;
var MAIN_HEIGHT = "calc(100% - ".concat(HEADER_HEIGHT, "px)");
export var Container = /*#__PURE__*/styled("div", {
  target: "e1atlu5c0"
})("position:relative;display:inline-block;width:inherit;height:100%;background-color:", palette.background, ";color:", palette.foreground, ";transform:translate(0,0);transition:transform 0.27s ease-in-out;font-family:", typography.font, ",sans-serif;user-select:none;overflow:hidden;");
export var Body = /*#__PURE__*/styled("div", {
  target: "e1atlu5c1"
})("position:relative;height:", MAIN_HEIGHT, ";");