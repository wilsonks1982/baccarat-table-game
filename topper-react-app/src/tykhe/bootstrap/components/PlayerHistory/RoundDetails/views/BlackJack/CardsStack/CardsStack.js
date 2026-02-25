function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

import React from 'react';
import { Bowser } from '@ezugi/primitives';
import { array } from 'prop-types';
import Card from '../Card';
import { CardsStackContainer } from './style';
import { MOBILE_CARD_SIZE, DESKTOP_CARD_SIZE, DESKTOP_CARDS_TRANSLATEX, MOBILE_CARDS_TRANSLATEX } from './constants/cardSizes';
const MIN_STACK_SIZE = 4;

const getCardOverlapDistance = (stackSize, isHandheld) => stackSize > MIN_STACK_SIZE // cards stacked
? isHandheld ? MOBILE_CARDS_TRANSLATEX.STACKED : DESKTOP_CARDS_TRANSLATEX.STACKED // default
: isHandheld ? MOBILE_CARDS_TRANSLATEX.DEFAULT : DESKTOP_CARDS_TRANSLATEX.DEFAULT;

const getStackContainerStyle = (stackSize, isHandheld) => {
  const cardWidth = isHandheld // cards stacked
  ? MOBILE_CARD_SIZE.WIDTH // default
  : DESKTOP_CARD_SIZE.WIDTH;
  const leftDistance = getCardOverlapDistance(stackSize, isHandheld); // calculate stack container WIDTH formula

  const stackContainerWidth = stackSize * cardWidth - (stackSize - 1) * leftDistance;
  return {
    width: stackContainerWidth
  };
};

const getCardPositioningStyle = (index, stackSize, isHandheld) => {
  const leftDistance = getCardOverlapDistance(stackSize, isHandheld);
  const translateXDistance = index * leftDistance;
  return {
    position: 'relative',
    zIndex: `${index}`,
    left: `-${translateXDistance}px`
  };
};

const renderCardsStack = (cardsList, isHandheld) => cardsList.map((cardVal, index) => /*#__PURE__*/React.createElement(Card, {
  key: `${index}_${cardVal.cardName}`,
  cardName: cardVal.cardName,
  double: cardVal.double,
  style: getCardPositioningStyle(index, cardsList.length, isHandheld)
}));

const CardsStack = ({
  cardsList,
  ...props
}) => /*#__PURE__*/React.createElement(Bowser, null, ({
  isHandheld
}) => /*#__PURE__*/React.createElement(CardsStackContainer, _extends({
  style: getStackContainerStyle(cardsList.length, isHandheld)
}, props), renderCardsStack(cardsList, isHandheld)));

CardsStack.propTypes = {
  cardsList: array
};
CardsStack.defaultProps = {
  cardsList: []
};
export default CardsStack;