/* eslint-disable camelcase */
import { isFullscreen, getDevice, getPlatform, getBrowser, getFrame, getOrientation } from '../../../utils';
import { userSelector, gameSelector, tableSelector, currentLanguageSelector } from '.';
import { INITIAL_DATA } from '../constants/analytics';
export const initialDataSelector = state => {
  const {
    operatorId,
    uid,
    clientIp,
    sessionId,
    currency
  } = userSelector(state);
  const {
    name,
    tableId,
    limitId
  } = gameSelector(state);
  const {
    dealer_id,
    limits
  } = tableSelector(state);
  const {
    Min_Bet: min_limit,
    Max_Bet: max_limit
  } = limits[limitId];
  return {
    event: INITIAL_DATA,
    player_id: uid,
    language_code: currentLanguageSelector(state).code,
    operator_id: operatorId,
    player_ip: clientIp,
    session_id: sessionId,
    currency,
    game_name: name,
    table_id: tableId,
    limit_id: limitId,
    device: getDevice(),
    browser: getBrowser(),
    frame: getFrame(),
    platform: getPlatform(),
    referral_url: document.referrer,
    resolution: `${window.innerWidth},${window.innerHeight}`,
    created_at: new Date().toUTCString(),
    local_time: new Date().toString(),
    orientation: getOrientation(),
    full_screen: +isFullscreen(),
    dealer_id,
    min_limit,
    max_limit
  };
};