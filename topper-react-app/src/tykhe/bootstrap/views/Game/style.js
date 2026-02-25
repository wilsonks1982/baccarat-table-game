import { css } from "@emotion/css";

export const preloaderClassName = css`
    position:fixed;
    top:0;
    left:0;
    width:100%;
    height:100%;
    z-index:5;
    user-select:none;
    pointer-events:none;
`
export const mobilePreloaderClassName = css`
    z-index:10;
`

// import { css } from '@emotion/css';
// export var preloaderClassName = /*#__PURE__*/css("position:fixed;top:0;left:0;width:100%;height:100%;z-index:5;user-select:none;pointer-events:none;");
// export var mobilePreloaderClassName = /*#__PURE__*/css("z-index:10;");