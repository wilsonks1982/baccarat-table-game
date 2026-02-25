import betsReducer from './reducers/bets'
import cardsReducer from './reducers/cards'
import roadsReducer from './reducers/roads'
import statisticsReducer from './reducers/statistics'

// import analyticsEpic from './epics/analytics/index'
import betsEpic from './epics/bets/index'
import cardsEpic from './epics/cards/index'
import roadsEpic from './epics/roads/index'
import socketEpic from './epics/socket/index'
import soundEpic from './epics/sound/index'
import demoEpic from './epics/demo/index'
import uiConfigEpic from './epics/uiConfig/index'


export {
    betsReducer,
    cardsReducer,
    roadsReducer,
    statisticsReducer,
    
    betsEpic,
    cardsEpic,
    roadsEpic,
    socketEpic,
    soundEpic,
    demoEpic,
    uiConfigEpic
}