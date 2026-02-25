import styled from '@emotion/styled';
export const videoElementCss = `
  body {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  video,
  #h5live-video-container {
    object-fit: contain;
    left: initial !important;
    top: initial !important;
    transform: none !important;
    margin: 0 !important;
    width: initial !important;
  }
`;
export const VideoWrapper = /*#__PURE__*/styled("div", {
  target: "e113wsdo0"
})("width:100%;height:100%;z-index:-1;display:flex;align-items:center;justify-content:center;", videoElementCss, ";> div{display:none !important;}", ({
  hideControls
}) => hideControls && `
    canvas {
      display: none;
    }
  `);