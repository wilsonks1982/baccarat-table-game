import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import { TABLET_MIN_WIDTH } from '../../constants/es';

// var rotate = /*#__PURE__*/keyframes('from{transform:rotate(0deg);}to{transform:rotate(-360deg)}');

const rotate = keyframes`
    from{transform:rotate(0deg);}
    to{transform:rotate(-360deg)}
`

// export var rotateClassName = /*#__PURE__*/css('animation:', rotate, ' 2.2s linear infinite;');

export const rotateClassName = css`
    animation: ${rotate} 2.2s linear infinite;
`

// export var Wrapper = /*#__PURE__*/styled('div', {
//   target: 'eybzo330'
// })('position:relative;@media (max-width:', TABLET_MIN_WIDTH, 'px){transform:scale(0.66);}');

export const Wrapper = styled.div`
    position:relative;
    @media (max-width: ${TABLET_MIN_WIDTH}px){
        transform:scale(0.66);
    }
`