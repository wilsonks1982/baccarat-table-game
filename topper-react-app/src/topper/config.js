import bowser from 'bowser';
import { BAC_COLORS, } from '../tykhe/constants/es';

import {
  betsEpic,
  betsReducer,
  cardsEpic,
  cardsReducer,
  roadsEpic,
  roadsReducer,
  socketEpic,
  statisticsReducer,
  uiConfigEpic,
} from './store';

import { WELCOME_TO_KNOCKOUT_DIALOG, } from './dialogs/constants';
// import { isCWonURL, isDTonURL, } from './utils';

const isHandheld = bowser.mobile || bowser.tablet;
const noComponent = () => Promise.resolve({ default: () => null, });

const defaultConfig = {
  components: {
    GameBoard: () => import('./views/GameBoard/GameBoard'),
    ResultDisplay: () => import('./components/ResultDisplay'),
    ResultMessage: () => import('./components/ResultMessage/ResultMessage'),
  },
  store: {
    epics: [ roadsEpic, socketEpic, betsEpic, cardsEpic, uiConfigEpic,  ],
    reducers: {
      roads: roadsReducer,
      bets: betsReducer,
      cards: cardsReducer,
      statistics: statisticsReducer,
    },
  },
  props: {
    BetToolbar: {
      style: {
        zIndex: 1,
      },
    },
    GameFooter: {
      background: BAC_COLORS.GAME_BOARD_BG_COLOR,
    },
  },
  gameBoardHeight: 22,
  desktopBoardToggle: true,
  landscapeToolbarOrientation: 'vertical',
  hideLeftSideDrawer: true,
  promptStates: [ 'PlaceBetIntentPool', ],
};
export default () => {
    return defaultConfig;
  
};
