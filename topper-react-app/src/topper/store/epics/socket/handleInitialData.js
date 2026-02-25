import { of, } from 'rxjs';
import { map, omit, } from 'ramda';
import { LOADING, } from '../../../../tykhe/constants/es';
import { actions, } from '../../../../tykhe/bootstrap';
import { ls, } from '../../../../tykhe/utils';

import { PLAYER_HAND, BANKER_HAND, } from '../../../constants/strings';
import cardsActions from '../../actions/cards';

import { isKnockoutBaccaratSelector, } from '../../selectors/game';
import { WELCOME_TO_KNOCKOUT_DIALOG, NO_KNOCKOUT_DIALOG, } from '../../../dialogs/constants';

const {
  socketActions: { socket, },
  roundActions: { round, },
  gameActions: { game, },
  settingsActions: { settings, },
  betActions: { bet, totalBet, },
  dialogActions: { dialog, },
  configActions: { config, },
} = actions;

export default function handleInitialData(socketMessage, state) {
  const { roundId,
    timeStamp,
    RoundTripStartTime,
    data,
    isOppositeBettingAllowed,
    isSuitedTieBetEnabled,
    isBetIntentStatisticsEnabled, } = socketMessage;
  const {
    History,
    ColdNumbers,
    HotNumbers,
    BankerCards,
    PlayerCards,
    playerBetOfThisRound,
    bankerHandValue,
    playerHandValue,
  } = data;
  const { TieBet = 0, SideBets = {}, BankerBet = 0, PlayerBet = 0, } = playerBetOfThisRound;
  const totalBetValue = TieBet + PlayerBet + BankerBet
      + Object.values(SideBets).reduce((total, curr) => total + curr, 0);
  const [ , noKnockoutDialog, ] = ls.get(NO_KNOCKOUT_DIALOG);
  const showDialog = isKnockoutBaccaratSelector(state) && !noKnockoutDialog;
  return of(
    socket.success(socketMessage),
    settings.init(),
    config.update({
      bets: {
        allowOpposite: isOppositeBettingAllowed,
        suitedTieEnabled: isSuitedTieBetEnabled,
      },
      baccarat: {
        showStatistics: isBetIntentStatisticsEnabled,
      },
    }),
    round.set({
      roundStatus: LOADING,
      roundId,
      roundTime: RoundTripStartTime,
      timestamp: timeStamp,
    }),
    game.set({
      gameResults: History,
      coldNumbers: ColdNumbers,
      hotNumbers: HotNumbers,
    }),
    dialog.add({ name: showDialog ? WELCOME_TO_KNOCKOUT_DIALOG : '', }),
    bet.apply({
      current: map((value) => ({ value, valid: true, }), {
        ...omit('SideBets', playerBetOfThisRound),
        ...playerBetOfThisRound.SideBets,
        ...(playerBetOfThisRound.SideBets || {}).WinningTotals,
      }),
    }),
    totalBet.set({ value: totalBetValue, }),
    cardsActions.cards.set({
      [BANKER_HAND]: { cards: BankerCards, totalValue: bankerHandValue, },
      [PLAYER_HAND]: { cards: PlayerCards, totalValue: playerHandValue, },
    })
  );
}
