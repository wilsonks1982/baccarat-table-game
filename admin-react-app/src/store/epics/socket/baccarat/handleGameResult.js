import { concat, of, } from 'rxjs';
import { last, } from 'ramda';

import { actions, } from '../../../../store';
import { GAME_RESULT, } from '../../../../constants/socketMessages';

import { roads, } from '../../../actions/roads';
import { lastGameResultSelector, } from '../../../selectors/game';

const {
  roundActions: { round, },
  gameActions: { game, },
} = actions;

export default function handleGameResult(socketMessage, state) {
  const { roundId, timeStamp, WinAmount, GameResults, LastWinners, } = socketMessage;
  return concat(
    of(
      game.set({
        gameResults: { ...lastGameResultSelector(state), ...GameResults, },
        lastWin: WinAmount,
      })
    ),
    of(
      round.set({
        roundStatus: GAME_RESULT,
        roundId,
        winAmount: WinAmount,
        gameResults: GameResults,
        timestamp: timeStamp,
        winnerList: LastWinners,
        winningNumber: last(GameResults),
      })
    ),
    of(roads.push(GameResults))
  );
}
