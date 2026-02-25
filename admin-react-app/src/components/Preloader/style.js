import { css, keyframes } from "@emotion/react";
import styled from "@emotion/styled";

import { TABLET_MIN_WIDTH } from '../../constants';
import { hex2rgba } from '../../utils';
import { theme } from '../../theme';
const {
  palette
} = theme;
const TRANSITION_TIME = 0.6;
const FOOTER_HEIGHT = 30; // px

// export var backgroundImageCover = /*#__PURE__*/css("background-size:cover;background-position:center;background-repeat:no-repeat;");

export const backgroundImageCover = css`
    background-size:cover;
    background-position:center;
    background-repeat:no-repeat;
`

// export var fadeIn = /*#__PURE__*/keyframes("from{opacity:0;}to{opacity:1;}");

export const fadeIn = keyframes`
    from{opacity:0;}
    to{opacity:1;}
`

// export var flexCenter = /*#__PURE__*/css("justify-content:center;align-items:center;");

export const flexCenter = css`
    justify-content:center;
    align-items:center;
`
// var onState = /*#__PURE__*/css("transition:transform ", TRANSITION_TIME, "s ease-in-out,opacity ", TRANSITION_TIME, "s ease-in-out;will-change:transform;transform:translateY(0);opacity:1;");

const onState = css`
    transition:transform ${TRANSITION_TIME}s ease-in-out,opacity ${TRANSITION_TIME}s ease-in-out;
    will-change:transform;
    transform:translateY(0);
    opacity:1;
`

// export var Header = /*#__PURE__*/styled("div", {
//   target: "ebiaair0"
// })("width:100%;height:80%;display:flex;flex-flow:column;", flexCenter, ";position:relative;", onState, ";pointer-events:all;");

export const Header = styled.div`
    width:100%;
    height:80%;
    display:flex;
    flex-flow:column;
    ${flexCenter};
    position:relative;
    ${onState};
    pointer-events:all;
`

// export var mobileClassName = /*#__PURE__*/css(Header, "{height:100%;}");

export const mobileClassName = css`
    width:100%;
    height:80%;
    display:flex;
    flex-flow:column;
    ${flexCenter};
    position:relative;
    ${onState};
    pointer-events:all;
    height:100%;
`

// export var Message = /*#__PURE__*/styled("p", {
//   target: "ebiaair1"
// })("font-size:26px;");

export const Message = styled.p`
    font-size:26px;
`

// export var MobileAnimationWrapper = /*#__PURE__*/styled("div", {
//   target: "ebiaair2"
// })("position:absolute;bottom:calc(", FOOTER_HEIGHT, "px + 10%);display:flex;", flexCenter, ";flex-flow:column nowrap;@media all and (orientation:landscape){position:relative;top:", FOOTER_HEIGHT, "px;bottom:0;}");

export const MobileAnimationWrapper = styled.div`
    position:absolute;
    bottom:calc(${FOOTER_HEIGHT}px + 10%);
    display:flex;
    ${flexCenter};
    flex-flow:column nowrap;

    @media all and (orientation:landscape){
        position:relative;
        top:${FOOTER_HEIGHT}px;
        bottom:0;
    }
`

// export var Footer = /*#__PURE__*/styled("div", {
//   target: "ebiaair3"
// })("height:20%;width:100%;display:flex;", flexCenter, ";", onState, ";pointer-events:all;");

export const Footer = styled.div`
    height:20%;
    width:100%;
    display:flex;
    ${flexCenter};
    ${onState};
    pointer-events:all;
`

// export var offState = /*#__PURE__*/css(Header, "{transform:translateY(-100%);opacity:0;}", Footer, "{transform:translateY(100%);opacity:0;}");

export const offState = css`
    width:100%;
    height:80%;
    display:flex;
    flex-flow:column;
    ${flexCenter};
    position:relative;
    ${onState};
    pointer-events:all;
    transform:translateY(-100%);
    opacity:0;
    height:20%;
    width:100%;
    display:flex;
    ${flexCenter};
    ${onState};
    pointer-events:all;
    transform:translateY(100%);
    opacity:0;
`

// export var Container = /*#__PURE__*/styled("div", {
//   target: "ebiaair4"
// })("position:relative;width:100%;height:100%;overflow:hidden;color:", palette.primary, ";");

export const Container = styled.div`
    position:relative;
    width:100%;
    height:100%;
    overflow:hidden;
    color:${palette.primary};
`

// export var Logo = /*#__PURE__*/styled("div", {
//   target: "ebiaair5"
// })("animation:", fadeIn, " ", TRANSITION_TIME / 2, "s linear;", backgroundImageCover, ";height:20%;max-height:75px;width:100%;background-size:contain;@media (min-width:", TABLET_MIN_WIDTH, "px){max-height:150px;}");

export const Logo = styled.div`
    animation: ${fadeIn}, ${ TRANSITION_TIME  / 2 }s linear;
    ${backgroundImageCover};
    height:80%;
    max-height:600px;
    width:100%;
    background-size:contain;
    
    @media (min-width:${TABLET_MIN_WIDTH}px){
        max-height:600px;
    }
`

// export var PoweredBy = /*#__PURE__*/styled("div", {
//   target: "ebiaair6"
// })("animation:", fadeIn, " ", TRANSITION_TIME / 2, "s linear;height:", FOOTER_HEIGHT, "px;width:100%;display:flex;", flexCenter, ";font-family:Roboto;font-size:14px;position:absolute;bottom:0;left:0;background:rgba(0,0,0,0.2);img{margin-left:10px;max-height:", FOOTER_HEIGHT, "px;width:auto;}");

export const PoweredBy = styled.div`
    animation: ${fadeIn} ${TRANSITION_TIME / 2}s linear;
    height:${FOOTER_HEIGHT}px;
    width:100%;
    display:flex;
    ${flexCenter};
    font-family:Roboto;
    font-size:14px;
    position:absolute;
    bottom:0;
    left:0;
    background:rgba(0,0,0,0.2);
    img {
        margin-left:10px;
        max-height:${FOOTER_HEIGHT}px;
        width:auto;
    }
`

// export var GameName = /*#__PURE__*/styled("div", {
//   target: "ebiaair7"
// })("margin-top:16px;font-family:Roboto;font-weight:500;font-size:14px;@media (min-width:", TABLET_MIN_WIDTH, "px){font-size:24px;}@media all and (orientation:portrait){margin-bottom:80px;}");


export const GameName = styled.div`
    margin-top:16px;
    font-family:Roboto;
    font-weight:500;
    font-size:14px;
    
    @media (min-width:${TABLET_MIN_WIDTH}px){
        font-size:24px;
    }
    
    @media all and (orientation:portrait){
        margin-bottom:80px;
    }
`

// export var Image = /*#__PURE__*/styled("div", {
//   target: "ebiaair8"
// })("animation:", fadeIn, " ", TRANSITION_TIME / 2, "s linear;", backgroundImageCover, ";width:100%;height:100%;position:absolute;top:0;left:0;z-index:-1;");

export const Image = styled.div`
    animation: ${fadeIn}  ${TRANSITION_TIME / 2}s linear;
    ${backgroundImageCover};
    width:100%;
    height:100%;
    position:absolute;
    top:0;
    left:0;
    z-index:-1;
`

// var pulseAnimation = /*#__PURE__*/keyframes("0%{transform:scale(0.9);}70%{transform:scale(1);box-shadow:0 0 0 50px rgba(255,255,255,0);}100%{transform:scale(0.9);box-shadow:0 0 0 0 rgba(255,255,255,0);}");

const pulseAnimation = keyframes`
    0%{transform:scale(0.9);}
    70%{transform:scale(1);box-shadow:0 0 0 50px rgba(255,255,255,0);}
    100%{transform:scale(0.9);box-shadow:0 0 0 0 rgba(255,255,255,0);}
`

// export var PulseButton = /*#__PURE__*/styled("span", {
//   target: "ebiaair9"
// })("border-radius:50%;width:50px;height:50px;background:#fff;animation:", pulseAnimation, " 1s infinite;box-shadow:0 0 0 0 rgba(255,255,255,0.5);pointer-events:all;");


export const PulseButton = styled.span`
    border-radius:50%;
    width:50px;
    height:50px;
    background:#fff;
    animation: ${pulseAnimation} 1s infinite;
    box-shadow:0 0 0 0 rgba(255,255,255,0.5);
    pointer-events:all;
`

Header.displayName = 'Header';
Footer.displayName = 'Footer';
Container.displayName = 'Container';
Logo.displayName = 'Logo';
PoweredBy.displayName = 'PoweredBy';
GameName.displayName = 'GameName';
Image.displayName = 'Image';