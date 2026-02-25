import { of, concat, } from 'rxjs';

import cardsActions from '../../../actions/cards';
import { playerCardsSelector, bankerCardsSelector, } from '../../../selectors/cards';
import { PLAYER_HAND, } from '../../../constants/strings';

export default function handleCardSqueezedMessage(socketMessage, state) {
  const { CardHand, CardIndex } = socketMessage;

  const { cards, } = CardHand === PLAYER_HAND ? playerCardsSelector(state) : bankerCardsSelector(state);
  const updatedCard = {...cards[CardIndex], squeezed: true}
  // cards[CardIndex] = updatedCard;
  cards.splice(CardIndex, 1, updatedCard) //using splice to replace at an index
  const cardHandValue = cards.filter((c) => c.squeezed == true).map((c) => c.CardValue).reduce((partialSum, a) => (partialSum + a) % 10, 0) || 0;


    return concat(
      of(
        cardsActions.cards.set({
          [CardHand]: {
            totalValue: cardHandValue,
            cards: [
              ...cards,
            ],
          },
        })
      )
    );
  
}
