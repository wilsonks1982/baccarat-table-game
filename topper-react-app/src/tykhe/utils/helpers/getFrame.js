import { FRAME } from '../../constants/es';
import isPopup from '../predicates/isPopup';
import isIframe from '../predicates/isIframe';
export var getFrame = function getFrame() {
  return isPopup() && FRAME.POPUP || isIframe() && FRAME.IFRAME || FRAME.FULL;
};