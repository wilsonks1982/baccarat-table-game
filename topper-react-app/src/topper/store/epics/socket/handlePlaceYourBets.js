import { of, } from 'rxjs';
import { actions, } from '../../../../tykhe/bootstrap';

import { lastGameResultSelector, } from '../../selectors/game';

const {
  gameActions: { game, },
  roundActions: {round, }
} = actions;

const EMPTY_OBJ = {};

export default function handlePlaceYourBets(socketMessage, state) {
  const {roundId, } = socketMessage;

  return of(
    game.set({ // reset winnings for prev game results
      gameResults: { ...lastGameResultSelector(state), wonSidebets: EMPTY_OBJ, winningBets: EMPTY_OBJ, },
    }),
    round.set({
      roundId,
    })
  );
}
