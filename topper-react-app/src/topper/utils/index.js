import bowser from 'bowser';
import qs from 'qs';

export const gameIdFromURL = Number(qs.parse(location.search, { ignoreQueryPrefix: true, }).game_id);

export const isCWonURL = gameIdFromURL === 45;
export const isDTonURL = gameIdFromURL === 24;

export const isHandheld = bowser.mobile || bowser.tablet;
