import { compose, converge, merge, path, prop, map, pickBy, isEmpty } from 'ramda';
import humps from "humps";
import qs from 'qs';
import { mapPropNames } from "../../../../utils";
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

const REACT_APP_PATH_INITIAL_DATA = "/api/baccarat/getInitialData"
const REACT_APP_PATH_FETCH_PAYOUTS = "/api/baccarat/fetchPayouts"


const INITIAL_DATA_URL = `${REACT_APP_API_ORIGIN}${REACT_APP_PATH_INITIAL_DATA}`;
const initialDataUrl = `${INITIAL_DATA_URL}?${qs.stringify(getGameParams())}`;
const payoutsUrl = `${REACT_APP_API_ORIGIN}${REACT_APP_PATH_FETCH_PAYOUTS}`;

export const fetchInitialData = () => fetch(initialDataUrl, {mode: 'cors'}).then(res => res.json()).catch(err => Promise.reject(err));
export const fetchPayouts = ({params}) => fetch(`${payoutsUrl}?${params}`, {mode: 'cors',}).then(res => res.json()).catch(err => Promise.reject(err));

function getAuthParams({ operatorId, token }) {
  var identifier = "".concat(operatorId).concat(token);
  return {
    operatorId: operatorId,
    token: token,
    identifier: identifier,
    game_id: "27",
    table_id: "32100",
  };
}

export const pluckAuthParams = compose(getAuthParams, prop('authenticationParams'));
export const pluckSkin = compose(map(JSON.parse), pickBy((value, key) => !isEmpty(value) && ['palette', 'typography', 'tints', 'toolbar'].includes(key)), mapPropNames(humps.camelize), path(['initialConfig', 'skin']));
export const pluckLocale = prop('locale');
export const pluckGame = converge((ap, gt, gp) => mapPropNames(humps.camelize)({ ...gt[ap.game_id],
  ...gp
}), [pluckAuthParams, prop('gameTypes'), getGameParams]);
export const pluckGameTypes = compose(map(mapPropNames(humps.camelize)), prop('gameTypes'));
export const pluckLanguage = prop('language');
export const pluckDefinitions = prop('definitions');
export const pluckPreloader = compose(mapPropNames(humps.camelize), converge(merge, [path(['initialConfig', 'preloader']), path(['locale', 'preloader'])]));
export const pluckErrorCode = compose(prop('errorCode'));
