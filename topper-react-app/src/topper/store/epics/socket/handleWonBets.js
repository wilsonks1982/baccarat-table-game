import { of, } from 'rxjs';
import { pick, values, } from 'ramda';
import { actions as bootstrapActions, } from '../../../../tykhe/bootstrap';

import { SIDEBETS, } from '../../../constants/betTypes';

const { gameActions: { game, }, } = bootstrapActions;

export default function handleWonBets({ WinningBets, }) {
  return of(game.set({
    gameResults: {
      wonSidebets: pick(values(SIDEBETS), WinningBets), // filter for sidebets only
      winningBets: WinningBets, // all bets
    },
  }));
}
