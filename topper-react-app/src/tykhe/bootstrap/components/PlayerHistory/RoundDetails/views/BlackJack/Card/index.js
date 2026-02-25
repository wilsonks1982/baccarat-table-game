function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

import React from 'react';
import { string, number, object, bool } from 'prop-types';
import { cx } from 'react-emotion';
import { Card as CardPrimitive } from '@ezugi/primitives';
import bowser from 'bowser';
import { CardContainer, slideInVerticalRotateClassName } from './style';
import { MOBILE_CARD_SIZE } from '../CardsStack/constants/cardSizes';
const isHandheld = bowser.mobile || bowser.tablet;

const Card = ({
  cardName,
  cardValue,
  double,
  style,
  className,
  ...props
}) => /*#__PURE__*/React.createElement(CardContainer, _extends({
  double: double,
  className: cx(double && slideInVerticalRotateClassName, className),
  style: { ...(isHandheld && {
      width: `${MOBILE_CARD_SIZE.WIDTH}px`,
      height: `${MOBILE_CARD_SIZE.HEIGHT}px`
    }),
    ...style
  }
}, props), /*#__PURE__*/React.createElement(CardPrimitive, {
  name: cardName,
  value: cardValue,
  width: "100%",
  height: "100%",
  "data-e2e": "player-history-card"
}));

Card.propTypes = {
  cardName: string,
  cardValue: number,
  double: bool,
  style: object
};
export default Card;