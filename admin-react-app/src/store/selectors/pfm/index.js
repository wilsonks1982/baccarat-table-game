import _objectSpread from "@babel/runtime/helpers/esm/objectSpread";
import { always, ifElse, flip, divide, propSatisfies, sum, pathOr, path, prop, propOr, not, compose, sortWith, descend, reverse, when, filter, values, isNil, sortBy, last as Rlast, anyPass, length, omit } from 'ramda';
// prop, propSatisfies, compose, not, isNil, propOr, divide, flip, pathOr, ifElse, always
import { createSelector } from 'reselect';

import { tableNamesLocaleSelector } from './locale';
export * from './locale';
export * from './video';
export * from './jackpot';
export * from './menu';
export * from './dialog';
export * from './ui';

//Config related
export const configSelector = propOr({}, 'config');
export const gameResultsConfigSelector = createSelector(configSelector, prop('gameResults'));
export const winnerListConfigSelector = createSelector(configSelector, prop('winnerList'));
export const definitionsSelector = createSelector(configSelector, prop('definitions'));
export const preloaderSelector = createSelector(configSelector, prop('preloader'));
export const generalConfigSelector = createSelector(configSelector, prop('general'));
export const abrAdaptionRuleSelector = createSelector(generalConfigSelector, propOr('deviationOfMean', 'abrAdaptionRule'));
export const widgetsSelector = createSelector(configSelector, prop('widgets'));
export const skinSelector = createSelector(configSelector, prop('skin'));
export const formatSelector = createSelector(configSelector, prop('format'));
export const authSelector = createSelector(configSelector, prop('authParams'));
export const cashierSelector = createSelector(configSelector, prop('cashier'));
export const chatConfigSelector = createSelector(configSelector, prop('chat'));
export const rouletteConfigSelector = createSelector(configSelector, prop('roulette'));
export const gameTypesSelector = createSelector(configSelector, prop('gameTypes'));
export const payoutsSelector = createSelector(configSelector, prop('payouts'));
export const filtersSelector = createSelector(configSelector, prop('filters'));
export const betsConfigSelector = createSelector(configSelector, prop('bets'));
export const homeMethodConfigSelector = createSelector(configSelector, path(['home', 'homeMethod']));
export const operatorLogoSelector = createSelector(
  definitionsSelector, 
  generalConfigSelector, 
  (def, gen) => {
    const {REACT_APP_API_ORIGIN = `http://${window.location.host}`} = window

    return gen.enableLogo ? `http://${REACT_APP_API_ORIGIN}/assets/CustomAssets/${gen.logoUrl}` : ''
  }
);

export const showGameInfoVersionSelector = createSelector(generalConfigSelector, propOr(false, 'showGameInfoVersion'));

//Admin Configurations Related
export const adminConfigSelector = createSelector(configSelector, propOr({
  'showInfoPaper': false,
  'tableName': 'BAC-000',
  'tableDifferential': 5000,
  'tableLimit': {
    Min_Bet: 100,
    Max_Bet: 5000,
    Min_SideBet:100,
    Max_SideBet:2000,
    Min_Tie: 100,
    Max_Tie:5000  
  }
}, 'admin'));
export const adminShowInfoPaperSelector = createSelector(adminConfigSelector, propOr(false, 'showInfoPaper'));
export const adminTableLimitSelector = createSelector(adminConfigSelector, propOr({}, 'tableLimit'))
export const adminTableNameSelector = createSelector(adminConfigSelector, propOr('BAC-000', 'tableName'));
export const adminTableDifferentialSelector = createSelector(adminConfigSelector, propOr(5000, 'tableDifferential'));


//User Related
export const userSelector = prop('user');
export const sessionStartSelector = createSelector(userSelector, prop('sessionStart'));
export const userNicknameSelector = path(['user', 'nickname']);
export const userCurrencySelector = pathOr('$', ['user', 'currency']);
export const currencySelector = createSelector(userSelector, prop('currency'));
export const userIdSelector = createSelector(userSelector, prop('uid'));
export const userRCISelector = createSelector(userSelector, prop('rci'));
export const userHistoryUrlSelector = createSelector(userSelector, prop('historyurl'));
export const clientIdSelector = createSelector(userSelector, prop('clientId'));
export const languagesSelector = createSelector(generalConfigSelector, prop('availableLanguages'));
export const allowVideoQualitySwitchSelector = createSelector(generalConfigSelector, prop('allowVideoQualitySwitch'));

export const currentLanguageSelector = createSelector(generalConfigSelector, languagesSelector, // eslint-disable-next-line
(generalConfig, languages) => languages.find(({
  code
}) => code === generalConfig.language) || languages.find(({
  code
}) => code === 'en') || languages[0]);


export const lobbySelector = propOr({}, 'lobby');
export const chatSelector = propOr({}, 'chat');
export const isChatMutedSelector = createSelector(chatSelector, prop('mute'));
export const roomMessagesSelector = createSelector(chatSelector, userSelector, (chat, user) => compose(when(() => chat.mute, filter(({
  name
}) => name === user.nickname)), pathOr([], ['room', 'messages']))(chat));
export const supportMessagesSelector = createSelector(chatSelector, path(['support', 'messages']));
export const unreadSupportMessagesCountSelector = createSelector(chatSelector, compose(length, filter(m => m.unread), pathOr([], ['support', 'messages']))); // Default currency to $
// TODO: check if this default should apply

export const userBalanceSelector = pathOr(0, ['user', 'balance']);

export const gameSelector = pathOr({}, ['game']);
export const limitIdSelector = createSelector(gameSelector, prop('limitId'));
export const gameIdSelector = createSelector(gameSelector, prop('gameId'));
export const gameNameSelector = createSelector(gameSelector, prop('name'));
export const isGameStartedSelector = createSelector(gameSelector, prop('started'));
export const isOTTRouletteSelector = createSelector(gameIdSelector, gameId => gameId == 29 || gameId == 35);
export const isAmericanRouletteSelector = createSelector(gameIdSelector, gameId => gameId == 31 || gameId == 35);
export const isAutoRouletteSelector = createSelector(gameIdSelector, generalConfigSelector, (gameId, generalConfig) => [7, 32].includes(gameId) && generalConfig.enableAutoSounds // AROU = 7, AAROU = 32
);
export const isBJSelector = createSelector(gameIdSelector, gameId => gameId == 1);
export const isABJSelector = createSelector(gameIdSelector, gameId => gameId == 10);
export const isUBJSelector = createSelector(gameIdSelector, gameId => gameId == 12); // Blackjack Salon Prive

export const isBJSPSelector = createSelector(gameIdSelector, gameId => gameId == 46); // Blackjack Video Chat

export const isBJVCSelector = createSelector(gameIdSelector, gameId => gameId == 51);
export const isBaccaratSelector = createSelector(gameIdSelector, gameId => [2, 20, 21, 22, 23, 24, 25, 26, 27, 28].includes(gameId));
export const isBlackjackSelector = anyPass([isBJSelector, isABJSelector, isUBJSelector, isBJSPSelector, isBJVCSelector]);
/* Get maximum number of seats taken per player */

export const maxNoOfSeatsPerPlayerSelector = createSelector(generalConfigSelector, path(['maxNoOfSeatsPerPlayer']));
/* Do not show timer on OTT or american OTT roulette */

export const showTimerSelector = createSelector(gameIdSelector, gameId => gameId != 29 && gameId != 35);

//Table Related
export const playerHistorySelector = propOr({}, 'history');
export const tableSelector = propOr({}, 'table');
export const tableIdSelector = path(['table', 'id']);
export const tableNameSelector = path(['table', 'title']);
export const tableLimitsSelector = path(['table', 'limits']);
export const dealerNameSelector = createSelector(tableSelector, function (table) {return table.dealer_name;});
export const localizedTableNameSelector = createSelector(tableNameSelector, tableIdSelector, tableNamesLocaleSelector, (tableName, tableId, tableNames) => propOr(tableName, `tableId_${tableId}`)(tableNames));



/**
 * Selector for the current limits of the table
 */

export const currentLimitsSelector = createSelector(tableLimitsSelector, gameSelector, (limits, game) => limits[game.limitId] || Object.values(limits)[0]);
export const minBetSelector = createSelector(currentLimitsSelector, propOr(0, 'Min_Bet'));
export const minBalanceSelector = createSelector(currentLimitsSelector, propOr(0, 'Min_Balance'));


/**
 * Selector for the chips based on current limits
 * Display only the first 7 chips
 */

 export const chipsSelector = createSelector(currentLimitsSelector, limits => limits.chips.slice(0, 7));
 export const validatedChipsSelector = createSelector( // eslint hax
 chipsSelector, userBalanceSelector, (chips, balance) => chips.map(chip => ({ ...chip,
   disabled: balance < chip.value
 })));
 export const selectedChipSelector = createSelector(gameSelector, game => game.selectedChip);

 

//Tips Related
export const tipsSelector = prop('tips');
export const showTipsSelector = createSelector(tipsSelector, prop('show'));
export const tipButtonStyleSelector = createSelector(generalConfigSelector, 
    function (general) {
        try {
            return JSON.parse(prop('tipDealerBtn')(general));
        } catch (ex) {
            return {};
        }
    }
);

//Jackpot
import { getSymbolByCurrencyCode } from '../../../utils/index';
export const jackpotSelector = function jackpotSelector(state) {
  return state.jackpot;
};
export const shouldShowJackpotSelector = createSelector(jackpotSelector, propSatisfies(compose(not, isNil), 'id'));
export const tickerValueSelector = createSelector(jackpotSelector, prop('tickerValue'));
export const jackpotIdSelector = createSelector(jackpotSelector, prop('id'));
export const jackpotFrequencySelector = createSelector(jackpotSelector, compose(flip(divide)(1000), propOr(2000, 'frequency')));
export const jackpotSeedSelector = createSelector(jackpotSelector, prop('seed'));
export const jackpotBetValueSelector = createSelector(jackpotSelector, prop('betValue'));
export const jackpotPlacedSelector = createSelector(jackpotSelector, propOr(false, 'betPlaced'));
const jackpotCurrencySymbolSelector = createSelector(ifElse(compose(propOr(false, 'showCurrencySymbol'), pathOr({}, ['config', 'format'])), compose(getSymbolByCurrencyCode, pathOr('$', ['user', 'currency'])), always('')), getSymbolByCurrencyCode);
export const jackpotTickerPropsSelector = createSelector(jackpotCurrencySymbolSelector, tickerValueSelector, jackpotFrequencySelector, function (currencySymbol, value, frequency) {
  return {
    currencySymbol: currencySymbol,
    value: value,
    duration: frequency,
    useEasing: false,
    separator: '',
    decimals: 2,
    decimal: '.'
  };
});
export const jackpotWinnerSelector = createSelector(jackpotSelector, propOr({}, 'winner'));


//Round
export const logoUrlSelector = createSelector(
  definitionsSelector, 
  generalConfigSelector, 
  (definitions, general) => {
    const {REACT_APP_API_ORIGIN = `http://${window.location.host}`} = window

    return general.enableLogo ? `http://${REACT_APP_API_ORIGIN}/assets/CustomAssets/${general.logoUrl}` : ''
  }
  );
  
export const nameBeforeGreetingSelector = pathOr(false, ['config', 'general', 'nameBeforeGreetingMessage']);
export const roundSelector = path(['round']);
export const roundIdSelector = path(['round', 'roundId']);
export const roundStatusSelector = pathOr('', ['round', 'roundStatus']);
export const winAmountSelector = createSelector(roundSelector, round => round.winAmount);
export const gameResultSelector = createSelector(roundSelector, round => round.gameResults || {});
export const gameTimerSelector = createSelector(roundSelector, round => ({
  timeLeft: round.timeLeft,
  totalTime: round.totalTime,
  roundStartTimestamp: round.roundStartTimestamp,
  roundTime: round.roundTime
}));
export const winnerSelector = createSelector(roundSelector, ({
  isWinner
}) => isWinner);
export const betsSelector = prop('bets');
export const totalBetSelector = pathOr(0, ['bets', 'totalBet']);
export const lastWinSelector = pathOr(0, ['game', 'lastWin']);
export const winningNumberSelector = compose(prop('WinningNumber'), pathOr({}, ['round', 'winningNumber']));
export const statisticsSelector = propOr({}, ['statistics']);
export const gameResultsSelector = createSelector(statisticsSelector, propOr([], 'gameResults'));
export const lastWinningNumberSelector = createSelector(gameResultsSelector, results => {
  const last = [...results].pop();
  return last.WinningNumber;
});
export const groupStatisticsSelector = createSelector(statisticsSelector, isAmericanRouletteSelector, ({
  group,
  percentages
}, american) => {
  const Zero = (percentages[0] || {}).percent;
  const DoubleZero = (percentages[37] || {}).percent;
  const results = { ...group,
    ...(isNil(Zero) ? {
      Zero: 0
    } : {
      Zero
    }),
    ...(isNil(DoubleZero) ? {
      DoubleZero: 0
    } : {
      DoubleZero
    })
  };
  !american && delete results.DoubleZero;
  const total = compose(sum, values)(results);
  return total ? results : {};
});
export const percentagesStatisticsSelector = createSelector(statisticsSelector, prop('percentages'));
export const hotAndColdNumbersSelector = (state, {
  type
}) => state.statistics[`${type}Numbers`];
export const lastSpinsSelector = createSelector(gameResultsSelector, reverse);
const sortByWinAmount = sortWith([descend(prop('WinAmount'))]);
const sortByAmount = sortBy(prop('amount'));
const defaultColor = {
  amount: -Infinity,
  color: '#DBDBDB'
};
export const winnerListPropsSelector = createSelector(winnerListConfigSelector, (winnerListConfig = {}) => omit(['colorConfig'], winnerListConfig));
export const winnerListSelector = pathOr([], ['round', 'winnerList']);
export const sortedWinnerListSelector = createSelector(winnerListSelector, winnerListConfigSelector, (winnerList, winnerListConfig = {}) => {
  const sortedList = sortByWinAmount(winnerList);
  const sortedColorConfig = sortByAmount(winnerListConfig.colorConfig || []);
  return sortedList.map(({
    WinAmount,
    ...rest
  }) => {
    const configuredColor = sortedColorConfig.find(({
      amount
    }) => WinAmount <= amount);
    const {
      color
    } = configuredColor || Rlast(sortedColorConfig) || defaultColor;
    return {
      WinAmount,
      ...rest,
      style: {
        color
      }
    };
  });
});
export const totalWinningsAmountSelector = createSelector(winnerListSelector, winnerList => winnerList.reduce((acc, {
  WinAmount
}) => acc + WinAmount, 0));
export const volumeSelector = path(['media', 'volume']);
export const gameSoundsSelector = path(['media', 'gameSounds']);
export const settingsSelector = createSelector(gameSoundsSelector, isChatMutedSelector, (gameSounds, hideOthersChat) => ({
  gameSounds,
  hideOthersChat
}));
export const userCanChatSelector = createSelector(userBalanceSelector, minBetSelector, (balance, minBet) => balance >= minBet);
export const canPlaceBetsSelector = createSelector(roundSelector, round => round.canPlaceBets);
export const cantPlaceBetsSelector = createSelector(canPlaceBetsSelector, not);
export const canBetOnStatisticsSelector = createSelector(generalConfigSelector, canPlaceBetsSelector, (generalConfig, userCanBet) => userCanBet && generalConfig.enableStatisticsBetting);
export const desktopBetToolbarConfigSelector = createSelector(generalConfigSelector, propOr(false, 'desktopBetToolbarBackground'));
export const idleGameBoardSelector = createSelector(canPlaceBetsSelector, not);
export const videoConfigSelector = createSelector(authSelector, definitionsSelector, userSelector, (auth, definitions, user) => {
  
  const {REACT_APP_API_ORIGIN = `http://${window.location.host}`} = window

  return {
  operatorId: parseInt(auth.operatorId),
  gameId: parseInt(auth.game_id),
  tableId: parseInt(auth.table_id),
  identifier: auth.identifier,
  cdnLocation: `http://${REACT_APP_API_ORIGIN}/api/baccarat/getStreams`,
  playerId: parseInt(user.sessionId)
}
}
);
export const allowWinBellowBetSelector = createSelector(generalConfigSelector, propOr(false, 'noWinBelowBet'));
export const ukgcMethodSelector = createSelector(generalConfigSelector, propOr('url', 'realityCheckButtonsMethod'));
export const shouldCelebrateSelector = createSelector(roundSelector, propOr(false, 'shouldCelebrate'));
export const isCricketWarSelector = createSelector(gameIdSelector, gameId => gameId == 45);
export const noWinBelowBetSelector = createSelector(allowWinBellowBetSelector, totalBetSelector, winAmountSelector, (noWinBelowBet, totalBet, totalWin) => totalWin > 0 && (totalBet < totalWin || !noWinBelowBet));
export const showCelebrationAnimationSelector = createSelector(isCricketWarSelector, roundSelector, shouldCelebrateSelector, (isCricketWar, round, isWin) => isCricketWar ? !!round.winAmount && round.winAmount > 0 : isWin);
