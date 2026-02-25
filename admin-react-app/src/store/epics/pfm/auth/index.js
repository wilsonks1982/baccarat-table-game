import bowser from 'bowser';
import { concat, of, from } from 'rxjs';
import { switchMap, flatMap, map, pluck, first, catchError, delay } from 'rxjs/operators';
import { ofType } from 'redux-observable';
import { path } from 'ramda';
import { camelize } from 'humps';
import {
  getAuthParams,
  authenticate,
  pluckTable,
  pluckTables,
  pluckGroups,
  pluckWidgets,
  pluckLocale,
  pluckHome,
  pluckChat,
  pluckGeneral,
  pluckCashier,
  pluckAmountDisplay,
  pluckUserData,
  pluckGameTypeData,
  pluckGameResults,
  pluckWinnerList,
  pluckFilters,
  pluckBetsConfig,
  getInitialChip,
  pluckBjMaximumSeatsPerPLayer
} from './utils';

// import { getGameParams } from '../../../util/epicsUtils'

//For production, these paramaters actually should be taken from the QueryString and filled
//Hardcoded now!
export const getGameParams = () => ({
  "operatorId": "20000181",
  "token": "ff1f8d33-333c-4b83-a64f-0414ed6a35cd",
  "game_id": "27",
  "table_id": "32100",
  "limit_id": "992712"
});

const gameName = window.REACT_APP_GAME_NAME;

import authActions from '../../../actions/pfm/auth';
import errorActions from '../../../actions/pfm/error';
import configActions from '../../../actions/pfm/config';
import userActions from '../../../actions/pfm/user';
import tableActions from '../../../actions/pfm/table';
import gameActions from '../../../actions/pfm/game';
import settingsActions from '../../../actions/pfm/settings';
import lobbyActions from '../../../actions/pfm/lobby';
import roundActions from "../../../actions/pfm/round";


const {
  config
} = configActions;
const {
  auth
} = authActions;
const {
  table
} = tableActions;
const {
  game
} = gameActions;
const {
  user
} = userActions;
const {
  settings
} = settingsActions;
const {
  lobby
} = lobbyActions;

const round = roundActions.round; //TODO:TBR


const authEpic = (action$, store$) => action$.pipe(
  ofType(auth.request),
  delay(5000),
  switchMap(() => store$.pipe(first(), pluck('config', 'authParams'))),
  map(getAuthParams),
  switchMap(ap => from(authenticate(ap))), flatMap(({
    result: data,
    error_code: errorCode,
    error_message: errorMessage
  }) => {
    if (bowser.samsungBrowser) {
      return of(errorActions.error.set({
        code: 1,
        message: 'Samsung browser is not supported',
        title: 'errors.samsung_browser_reject_title',
        description: 'errors.samsung_browser_reject_desc',
        actionLabel: 'general.go_back'
      }));
    }

    if (errorCode || errorMessage) {
      return of(auth.failure({
        code: errorCode,
        message: errorMessage,
        label: errorMessage
      }));
    }

    const tableData = pluckTable(data);
    const allTables = pluckTables(data);
    const groups = pluckGroups(data);
    const limits = path(['limits', getGameParams().limit_id], tableData) || Object.values(tableData.limits)[0];
    const minBet = path(['Min_Bet'], limits);
    const selectedChip = getInitialChip({
      chips: limits.chips,
      minBet
    });
    const widgets = pluckWidgets(data);
    const locale = pluckLocale(data);
    const home = pluckHome(data);
    const chat = pluckChat(data);
    const general = pluckGeneral(data);
    const cashier = pluckCashier(data);
    const format = pluckAmountDisplay(data);
    const gameResults = pluckGameResults(data);
    const winnerList = pluckWinnerList(data);
    const filters = pluckFilters(data);
    const bets = pluckBetsConfig(data);
    const maxNoOfSeatsPerPlayer = pluckBjMaximumSeatsPerPLayer(data);

    const gameData = (() => {
      try {
        return pluckGameTypeData(data);
      } catch (e) {
        return {};
      }
    })();

    return concat(
      of(config.update({
        widgets,
        locale,
        home,
        chat,
        general: {
          maxNoOfSeatsPerPlayer,
          ...general
        },
        cashier,
        format,
        [camelize(gameName)]: gameData,
        gameResults,
        winnerList,
        filters,
        bets
      })),
      of(user.set({ sessionStart: Date.now(), ...pluckUserData(data) })),
      of(table.set(tableData)),
      of(lobby.patch({ authTables: allTables, authGroups: groups })),
      of(game.set({ selectedChip, limitId: limits.id })),
      of(auth.success()),
      of(round.set({ roundId: 1 })),
      of(settings.clear())
    );
  }), catchError(err => of(errorActions.error.set({
    code: 1,
    message: err.message || 'Game load failure',
    title: 'errors.game_load_failure_title',
    description: 'errors.game_load_failure_desc',
    actionLabel: 'general.go_back'
  }))));


export default authEpic;