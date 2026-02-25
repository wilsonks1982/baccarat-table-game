import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import { SIZES } from "../../constants/es";
import { hex2rgba } from "../../utils";
import { theme } from "../../bootstrap";
import { backgroundImageCover, flexCenter, blinkAnimation } from "../styles";
var palette = theme.palette,
  tints = theme.tints,
  typography = theme.typography;
var LOGO_WIDTH = 100;
var LOGO_HEIGHT = 70;
var LOGO_MARGIN = 10;

var wrapperBackground = function wrapperBackground(props) {
  return /*#__PURE__*/ css(
    "position:relative;&:before{position:absolute;content:'';top:0;right:0;left:0;bottom:0;opacity:",
    tints.primary,
    ";z-index:-1;background:",
    props.background || palette.background,
    ";}"
  );
};

export var StyledHeader = /*#__PURE__*/ styled("header", {
  target: "epsfebj0",
})(
  "display:flex;box-sizing:border-box;width:100%;flex-flow:row wrap;justify-content:space-between;position:relative;height:",
  SIZES.HEADER_DESKTOP_HEIGHT,
  "px;color:",
  palette.foreground,
  ";fill:",
  palette.foreground,
  ";"
);
export var LeftWrapper = /*#__PURE__*/ styled("div", {
  target: "epsfebj1",
})(
  "display:flex;flex-flow:row wrap;height:",
  LOGO_HEIGHT,
  "px;",
  wrapperBackground,
  ";align-items:center;justify-content:center;"
);
export var spaceBetweenWrapper = /*#__PURE__*/ css(
  "justify-content:space-between;"
);
export var RightWrapper = /*#__PURE__*/ styled("div", {
  target: "epsfebj2",
})(
  wrapperBackground,
  ";margin-left:auto;height:",
  SIZES.HEADER_DESKTOP_HEIGHT,
  "px;"
);
export var Logo = /*#__PURE__*/ styled("div", {
  target: "epsfebj3",
})(
  "width:",
  LOGO_WIDTH - 2 * LOGO_MARGIN,
  "px;height:",
  LOGO_HEIGHT - 2 * LOGO_MARGIN,
  "px;margin:",
  LOGO_MARGIN,
  "px;",
  backgroundImageCover,
  ";background-size:contain;"
);
export var TableName = /*#__PURE__*/ styled("p", {
  target: "epsfebj4",
})(
  "font-family:",
  typography.font,
  ",sans-serif;font-size:16px;font-weight:500;letter-spacing:3.1px;text-align:center;text-shadow:1px 1px 1px rgba(0,0,0,0.6);margin:0;box-sizing:border-box;"
);
export var Toolbar = /*#__PURE__*/ styled("div", {
  target: "epsfebj5",
})();
export var TableNameLimitsWrapper = /*#__PURE__*/ styled("div", {
  target: "epsfebj6",
})(
  "display:flex;flex-flow:column nowrap;justify-content:flex-end;align-items:center;padding:10px 10px 5px 10px;"
);
export var LimitsWrapper = /*#__PURE__*/ styled("div", {
  target: "epsfebj7",
})(
  "align-self:flex-end;width:100%;height:19px;color:",
  palette.foreground,
  ";fill:",
  palette.foreground,
  ";"
);
export var Label = /*#__PURE__*/ styled("p", {
  target: "epsfebj8",
})(
  "font-family:",
  typography.font,
  ",sans-serif;font-size:14px;font-weight:500;text-align:center;margin:0;"
);
export var LimitsHeader = /*#__PURE__*/ styled("div", {
  target: "epsfebj9",
})(
  "display:flex;flex-flow:row wrap;height:100%;color:",
  palette.highlight,
  ";user-select:none;cursor:pointer;",
  flexCenter,
  ";",
  Label,
  "{padding-right:3px;}"
);
export var LimitsBody = /*#__PURE__*/ styled("div", {
  target: "epsfebj10",
})("position:absolute;overflow:hidden;pointer-events:none;");
export var LobbyButton = /*#__PURE__*/ styled("button", {
  target: "epsfebj11",
})(
  "position:relative;border:none;outline:none;margin:0 0 0 4px;padding:0;display:flex;justify-content:center;align-items:center;flex-flow:row wrap;min-width:100px;height:",
  LOGO_HEIGHT,
  "px;color:",
  palette.primary,
  ";user-select:none;cursor:pointer;background:",
  hex2rgba(palette.background, 0.87),
  ";overflow:hidden;"
);
var pulseEffect = /*#__PURE__*/ keyframes(
  "0%,3%,6%,9%,12%,15%,18%,21%,24%,27%,30%{background:",
  hex2rgba(palette.background, 0.87),
  ";}1.5%,4.5%,7.5%,10.5%,13.5%,16.5%,19.5%,22.5%,25.5%,28.5%{background:",
  hex2rgba("#6b7093", 0.6),
  ";}"
);
export var lobbyButtonEffect = /*#__PURE__*/ css(
  "animation-name:",
  pulseEffect,
  ";animation-duration:85s;animation-iteration-count:infinite;animation-timing-function:linear;animation-delay:4s;"
);
export var lobbyButtonIcon = /*#__PURE__*/ css(
  "position:absolute;left:-30%;bottom:-30%;opacity:0.1;"
);
export var LobbyButtonLabel = /*#__PURE__*/ styled("h3", {
  target: "epsfebj12",
})(
  "margin:0;padding:0 8px;font-weight:normal;letter-spacing:4px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden;color:",
  palette.foreground,
  ";"
);
export var highlighted = /*#__PURE__*/ css(
  "> svg{color:",
  palette.accent,
  ";fill:",
  palette.accent,
  ";}"
);

var createFillAnimation = function createFillAnimation() {
  var color =
    arguments.length > 0 && arguments[0] !== undefined
      ? arguments[0]
      : palette.accent;
  return /*#__PURE__*/ keyframes(
    "from{fill:",
    color,
    ";}to{fill:",
    palette.foreground,
    ";}"
  );
};

export var ArrowWrapper = /*#__PURE__*/ styled("div", {
  target: "epsfebj13",
})(
  "position:absolute;top:45px;",
  function (props) {
    return props.miniLobby && /*#__PURE__*/ css("transform:rotate(180deg);");
  },
  ";transition:transform 0.2s;"
);
export var createAnimated = function createAnimated() {
  var color =
    arguments.length > 0 && arguments[0] !== undefined
      ? arguments[0]
      : palette.accent;
  return /*#__PURE__*/ css(
    "> svg{fill:",
    color,
    ";animation-name:",
    blinkAnimation,
    ",",
    createFillAnimation(color),
    ";animation-duration:1s,0.5s;animation-delay:0s,4.8s;animation-timing-function:linear,linear;animation-iteration-count:8,1;animation-fill-mode:none,forwards;}"
  );
};
export var TipsButton = /*#__PURE__*/ styled("div", {
  target: "epsfebj14",
})(
  "display:inline-flex;justify-content:center;align-items:center;width:",
  LOGO_HEIGHT,
  "px;height:",
  LOGO_HEIGHT,
  "px;cursor:pointer;background:",
  hex2rgba(palette.background, 0.87),
  ";margin:0 0 0 4px;"
);
export var PayoutsContainer = /*#__PURE__*/ styled("div", {
  target: "epsfebj15",
})(
  "will-change:transform;position:relative;overflow:hidden;transition:transform 0.13s linear;&::before{position:absolute;content:'';top:0;right:0;left:0;bottom:0;opacity:0.87;z-index:-1;background:",
  palette.background,
  ";}"
);
export var openLimitsClassName = /*#__PURE__*/ css("transform:translateY(0);");
export var closeLimitsClassName = /*#__PURE__*/ css("transform:translateY(-100%);");
