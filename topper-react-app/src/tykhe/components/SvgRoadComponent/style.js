import { css } from '@emotion/css';
import { fadeIn } from '../styles/helpers';
export var fadeInClassName = /*#__PURE__*/css("opacity:0;animation:", fadeIn, " 0.27s forwards;");
export var pulseClassName = /*#__PURE__*/css("animation-iteration-count:infinite;animation-direction:alternate;animation-duration:1s;");