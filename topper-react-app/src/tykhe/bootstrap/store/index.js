import { compose, createStore, applyMiddleware, combineReducers } from 'redux';
import { combineEpics, createEpicMiddleware } from 'redux-observable';
import logger from 'redux-logger'


import errorReducer from './reducers/error';
import configReducer from './reducers/config';
import localeReducer from './reducers/locale';
import dialogReducer from './reducers/dialog';
import testReducer from './reducers/test';

import tableReducer from './reducers/table';
import gameReducer from './reducers/game';
import userReducer from './reducers/user';
import roundReducer from './reducers/round';
import mediaReducer from './reducers/media';
import jackpotReducer from './reducers/jackpot';
import notificationReducer from './reducers/notification';
import uiReducer from './reducers/ui';
import menuReducer from './reducers/menu';
import videoReducer from './reducers/video';

// import chatReducer from './reducers/chat';
// import playerHistoryReducer from './reducers/playerHistory';
// import tipsReducer from './reducers/tips';
// import lobbyReducer from './reducers/lobby';

import authEpic from './epics/auth';
import configEpic from './epics/config';
import gameEpic from './epics/game'
import roundEpic from './epics/round'
import socketEpic from './epics/socket'
import soundEpic from './epics/sound';
import videoEpic from './epics/video'

import * as actions from './actions';
import * as constants from './constants/index';
import * as selectors from './selectors';

export { actions, constants, selectors};

var seedReducers = {
  error: errorReducer,
  config: configReducer,
  locale: localeReducer,
  dialog: dialogReducer,
  user: userReducer,
  game: gameReducer,
  table: tableReducer,
  round: roundReducer,
  // history: playerHistoryReducer,
  media: mediaReducer,
  video: videoReducer,
  notifications: notificationReducer,
  // chat: chatReducer,
  // tips: tipsReducer,
  // lobby: lobbyReducer,
  jackpot: jackpotReducer,
  menu: menuReducer,
  ui: uiReducer,
  test: testReducer
};

const seedEpics = [configEpic, authEpic, soundEpic, socketEpic, gameEpic, videoEpic, roundEpic ]

export default ({epics = [], reducers = {}}) => {

    var rootEpic = combineEpics(...seedEpics, ...epics)
    var baseReducer = combineReducers({...reducers, ...seedReducers})

    var composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
    var epicMiddleware = createEpicMiddleware();
    var store = createStore(
                    baseReducer, 
                    {}, 
                    composeEnhancers(applyMiddleware(epicMiddleware, logger))
            );

    epicMiddleware.run(rootEpic);
    return {
      store: store,
      rootEpic: rootEpic,
      baseReducer: baseReducer
    };

}