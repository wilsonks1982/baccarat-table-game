import { css, keyframes } from "@emotion/react";
import { THEME as theme } from "../../constants/es";

const palette = theme.palette

export const backgroundImageCover = css`
    background-size:cover;
    background-position:center;
    background-repeat:no-repeat;
`

export const fadeIn = keyframes`
    from{opacity:0;}
    to{opacity:1;}
`

export const flexCenter = css`
    justify-content:center;
    align-items:center;
`

export const singleLine = css`
    white-space:nowrap;
    overflow:hidden;
    text-overflow:ellipsis;
`

export const blinkAnimation = keyframes`
    0%{opacity:1;}
    50%{opacity:0;}
    100%{opacity:1;}
`

export const fillAnimation = keyframes`
    from{fill: ${palette.accent}}
    to{fill:    ${palette.foreground}}
`


// import { css, keyframes } from '@emotion/css';
// import styled from '@emotion/styled';
// import { theme } from '../theme';
// var palette = theme.palette;
// export var backgroundImageCover = /*#__PURE__*/css('background-size:cover;background-position:center;background-repeat:no-repeat;');
// export var fadeIn = /*#__PURE__*/keyframes('from{opacity:0;}to{opacity:1;}');
// export var flexCenter = /*#__PURE__*/css('justify-content:center;align-items:center;');
// export var singleLine = /*#__PURE__*/css('white-space:nowrap;overflow:hidden;text-overflow:ellipsis;');
// export var blinkAnimation = /*#__PURE__*/keyframes('0%{opacity:1;}50%{opacity:0;}100%{opacity:1;}');
// export var fillAnimation = /*#__PURE__*/keyframes('from{fill:', palette.accent, ';}to{fill:', palette.foreground, '}');