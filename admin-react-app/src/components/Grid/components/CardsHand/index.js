import React, { useMemo, } from 'react';
import { cx, } from '@emotion/css';
import { oneOf, number, func, } from 'prop-types';
import { applySpec, range, map, } from 'ramda';

import { Card, } from '../../../../primitives';
import { useAppState, } from '../../../../hooks';
import { PLAYER_HAND, BANKER_HAND, } from '../../../../constants/strings';
import { ContainerSVG, cardEnterAnimation, playerSideCardAnimation, } from './style';
import { cardsSelector, } from '../../../../store/selectors/cards';

import { getMaxNumberOfCards, shouldRotateCard, } from './functions';
import { CARD_RATIO, } from './constants';

function CardsHand({ hand, cardWidth, gutter, ...props }) {
  const [ { cards, }, ] = useAppState(
    applySpec({
      cards: cardsSelector,
    })
  );
  const isDragonTiger = false;
  const isCricketWar = false;
  const currentCards = cards[hand].cards || [];

  const maxNumberOfCards = useMemo(() => getMaxNumberOfCards({ isDragonTiger, isCricketWar, }),
    [ isDragonTiger, isCricketWar, ]);
  const cardPositions = useMemo(
    () => map((index) => {
      const offset = index * (cardWidth + gutter);
      const cardHeight = Math.round(cardWidth * CARD_RATIO);
      const shouldRotate = shouldRotateCard({ index, maxNumberOfCards, isDragonTiger, isCricketWar, });

      const x = index === 0 ? 0 : offset;
      const y = 38;

      return {
        x,
        y: hand === PLAYER_HAND && shouldRotate ? offset + cardHeight + gutter + y : y,
        height: shouldRotate ? cardHeight : '100%',
        width: shouldRotate ? '100%' : cardWidth,
        ...(shouldRotate && {
          transform: `rotate(90 ${x + cardWidth - gutter} ${y + cardWidth / 2 - gutter})`,
        }),
      };
    }, range(0, maxNumberOfCards)),
    [ cardWidth, gutter, hand, isDragonTiger, isCricketWar, maxNumberOfCards, ]
  );

  return (
    <ContainerSVG height={100} width={150} x={0} y={0} id={`${hand}-cards`} viewBox="0 0 150 100" {...props}>
      {currentCards.slice(0, maxNumberOfCards).map(({ CardName, CardValue, }, index) => {
        const { x, y, width, height, transform, } = cardPositions[index];

        return (
          <g key={`${hand}-${CardName}-${index}`} transform={transform}>
            <g className={cx(cardEnterAnimation, { [playerSideCardAnimation]: !!transform && hand === PLAYER_HAND, })}>
              <Card name={CardName} value={CardValue} x={x} y={y} width={width} height={height} />
            </g>
          </g>
        );
      })}
    </ContainerSVG>
  );
}

CardsHand.propTypes = {
  hand: oneOf([ PLAYER_HAND, BANKER_HAND, ]),
  cardWidth: number,
  dispatch: func,
  gutter: number,
};

CardsHand.defaultProps = {
  cardWidth: 36,
  gutter: 2,
};

export default CardsHand;
