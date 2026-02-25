import { of, concat, } from 'rxjs';

import cardsActions from '../../../actions/cards';
import { playerCardsSelector, bankerCardsSelector, } from '../../../selectors/cards';
import { PLAYER_HAND, } from '../../../constants/strings';

export default function handleCardMessage(socketMessage, state) {
  const { CardHand, CardHandValue, CardName, CardValue, squeezed = false } = socketMessage;

  const { cards, } = CardHand === PLAYER_HAND ? playerCardsSelector(state) : bankerCardsSelector(state);
  const cardHandValue = cards.filter((c) => c.squeezed == true).map((c) => c.CardValue).reduce((partialSum, a) => (partialSum + a) % 10, 0) || 0;


  if(squeezed == true) {
    return concat(
      of(
        cardsActions.cards.set({
          [CardHand]: {
            totalValue: CardHandValue,
            cards: [
              ...cards,
              {
                CardName,
                CardValue,
                squeezed : true,
              },
            ],
          },
        })
      )
    );
  } else {
    return concat(
      of(
        cardsActions.cards.set({
          [CardHand]: {
            totalValue: cardHandValue,
            cards: [
              ...cards,
              {
                CardName,
                CardValue,
                squeezed : false,
              },
            ],
          },
        })
      )
    );
  }
}
