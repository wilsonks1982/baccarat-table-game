import { compose, createStore, applyMiddleware, combineReducers } from 'redux';
import { combineEpics, createEpicMiddleware } from 'redux-observable';
import logger from 'redux-logger'

import * as actions from './actions';
import * as selectors from './selectors';

//Admin Specific reducers
import logsReducer from './reducers/logs'
import playersReducer from './reducers/players'
import transactionsReducer from './reducers/transactions'
import operationsReducer from './reducers/operations';

//Baccarat Specific Reducers
import betsReducer from './reducers/bets'
import cardsReducer from './reducers/cards'
import roadsReducer from './reducers/roads'
import statisticsReducer from './reducers/statistics'

//PFM specific Reducers
// import chatReducer from './reducers/pfm/chat';
import configReducer from './reducers/pfm/config';
import playerHistoryReducer from './reducers/pfm/playerHistory';
import tableReducer from './reducers/table'
import mediaReducer from './reducers/pfm/media';
import videoReducer from './reducers/pfm/video';
import notificationReducer from './reducers/pfm/notification';
import dialogReducer from './reducers/pfm/dialog';
import roundReducer from './reducers/pfm/round';
import gameReducer from './reducers/pfm/game';
import userReducer from './reducers/pfm/user';
import localeReducer from './reducers/pfm/locale';
import errorReducer from './reducers/pfm/error';
import tipsReducer from './reducers/pfm/tips';
import lobbyReducer from './reducers/pfm/lobby';
import jackpotReducer from './reducers/pfm/jackpot';
import menuReducer from './reducers/pfm/menu';
import uiReducer from './reducers/pfm/ui';

//Baccarat Specific Epics
import socketEpic from './epics/socket'
// import betsEpic from './epics/bets'
import cardsEpic from './epics/cards'
import roadsEpic from './epics/roads'

//Admin Specific Epics
import playersEpic from './epics/players'
import adminEpic from './epics/admin'


//PFM specific epics
import configEpic from './epics/pfm/config'
import authEpic from './epics/pfm/auth';
import videoEpic from './epics/pfm/video'
import soundEpic from './epics/pfm/sound'

const baccaratEpics = [socketEpic, cardsEpic, roadsEpic]
const adminEpics = [playersEpic, adminEpic]
const pfmEpics = [configEpic, authEpic, videoEpic, soundEpic]

export { actions, selectors };

export default () => {
    const appReducers = combineReducers({
        logs: logsReducer,
        table: tableReducer,
        players: playersReducer,
        transactions: transactionsReducer,
        operations: operationsReducer,

        bets: betsReducer,
        cards: cardsReducer,
        roads: roadsReducer,
        statistics: statisticsReducer,        

        config: configReducer,
        history: playerHistoryReducer,
        table: tableReducer,
        media: mediaReducer,
        video: videoReducer,
        notifications: notificationReducer,
        dialog: dialogReducer,
        round: roundReducer,
        // chat: (s, a) => chatReducer(s, a, state),
        game: gameReducer,
        user: userReducer,
        locale: localeReducer,
        error: errorReducer,
        tips: tipsReducer,
        lobby: lobbyReducer,
        jackpot: jackpotReducer,
        menu: menuReducer,
        ui: uiReducer,
    })

    const appEpics = combineEpics(...baccaratEpics, ...adminEpics, ...pfmEpics )

    var composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
    var epicMiddleware = createEpicMiddleware();

    var store = createStore(appReducers, {}, composeEnhancers(applyMiddleware(epicMiddleware, logger)));
    epicMiddleware.run(appEpics);

    return {
        store,
        appReducers,
        appEpics
    }
}