import { append, compose, evolve, path, pathOr, prop, init, split, join, tap } from 'ramda';
import { mapPropNames } from '../../../../utils';
import humps from 'humps';
import qs from 'qs';
// import { getGameParams } from '../../../util/epicsUtils';

//For production, these paramaters actually should be taken from the QueryString and filled
//Hardcoded now!
export const getGameParams = () => ({
  "operatorId": "20000181",
  "token": "ff1f8d33-333c-4b83-a64f-0414ed6a35cd",
  "game_id": "27",
  "table_id": "32100",
  "limit_id": "992712"
});

const {REACT_APP_API_ORIGIN = `http://${window.location.host}`} = window

const REACT_APP_API_PATH_AUTHENTICATE = "/api/baccarat/authenticate"

const AUTH_URL = `${REACT_APP_API_ORIGIN}${REACT_APP_API_PATH_AUTHENTICATE}`;

export const authenticate = params => fetch(`${AUTH_URL}?${qs.stringify(params)}`, {mode: 'cors',}).then(res => res.json()).catch(err => Promise.reject(err));

export function getAuthParams({operatorId, token}) {
    const identifier = `${operatorId}${token}`;
    return {
      operatorId: operatorId,
      token: token,
      identifier: identifier,
      game_id: "27",
      table_id: "32100",
    };
}

export const pluckLocale = prop('locale');
export const pluckUserData = compose(evolve({
  clientId: compose(join('|'), append(getGameParams().table_id), init, split('|')),
  historyurl: historyurl => {
    if (!historyurl) return historyurl;

    try {
      // eslint-disable-next-line no-new
      new URL(historyurl);
      return historyurl;
    } catch (error) {
      return `https://${historyurl}`;
    }
  }
}), mapPropNames(humps.camelize), prop('user_data'));


export var pluckWidgets = compose(mapPropNames(humps.camelize), path(['config', 'widgets']));
export const pluckGroups = prop('groups');
export const pluckHome = compose(mapPropNames(humps.camelize), path(['config', 'home']));
export const pluckChat = compose(mapPropNames(humps.camelize), pathOr({}, ['config', 'chat']));
export const pluckGeneral = compose(mapPropNames(humps.camelize), path(['config', 'general']));
export const pluckGameResults = compose(mapPropNames(humps.camelize), pathOr({}, ['config', 'game_results']));
export const pluckWinnerList = compose(mapPropNames(humps.camelize), pathOr({}, ['config', 'winner_list']));
export const pluckTable = compose(path(['tables', getGameParams().table_id]));
export const pluckTables = prop('tables');
export const pluckCashier = compose(mapPropNames(humps.camelize), path(['config', 'cashier']));
export const pluckAmountDisplay = compose(mapPropNames(humps.camelize), path(['config', 'amount_display']));
export const pluckGameTypeData = compose(mapPropNames(humps.camelize), path(['config', window.REACT_APP_GAME_NAME]));
export const pluckBjMaximumSeatsPerPLayer = compose(pathOr(2, ['config', 'blackjack', 'max_no_of_seats_per_player']));
export const pluckFilters = compose(mapPropNames(humps.camelize), pathOr({}, ['config', 'filters']));
export const pluckBetsConfig = compose(mapPropNames(humps.camelize), pathOr({}, ['config', 'bets']));
export function getInitialChip({
  chips,
  minBet
}) {
  const minLimitChip = chips.find(chip => chip.value >= minBet);
  const defaultSelectedChip = chips.find(chip => chip.default);
  return defaultSelectedChip || minLimitChip || chips[0];
}