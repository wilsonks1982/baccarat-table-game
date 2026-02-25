import { css, keyframes, } from '@emotion/css';

const zoomHoverAnimation = keyframes`
  to {
    transform: scale(1.1);
  }
`;

export const tooltipClassName = css`
  position: absolute;
  pointer-events: none;
  width: 100%;
  height: 100%;
  transform-origin: 50% 50%;
  .animation {
    animation: ${zoomHoverAnimation} 0.5s alternate infinite;
  }
  .container {
    position: absolute;
    top: 0;
    left: 0;
    transform: translate(-50%, -50%);
    .background {
      position: absolute;
      z-index: -1;
      background-color: #1c1f3e;
      border: 2px solid #1c1f3e;
      opacity: 0.6;
      width: 100%;
      height: 100%;
      border-radius: 6px;
    }
    p {
      font-size: 14px;
      margin: 0;
      color: white;
      padding: 10px;
      text-transform: uppercase;
      white-space: nowrap;
    }
  }
`;
