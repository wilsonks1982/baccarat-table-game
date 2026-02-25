import { handleActions } from 'redux-actions';
import testActions from '../actions/test';
import { 
  GAME_ENGINE_INTERFACE,
  INITIALIZE_PLAYER,
  INITIAL_DATA,
  CURRENT_BALANCE,
  PLACE_YOUR_BETS,
  CARD,
  CANCEL_LAST_CARD,
  GAME_RESULT,
  SHUFFLE,
  NO_MORE_BETS
} from '../constants/test';
const INITIAL_STATE = {
    open: false,
    page: { name: INITIALIZE_PLAYER, title: "INITIALIZE_PLAYER",},
    menu: [
      {
        label: 'Andar Bahar',
        IconStr: 'CogIcon',
        page: {name: GAME_ENGINE_INTERFACE, title: "Andar Bahar",},
        children: [
          {
            label: 'Upward',
            IconStr: 'ShieldCheckIcon',
            page: {name: GAME_ENGINE_INTERFACE, title: "Upward",},
            children: [
              {
                label: 'INITIALIZE_PLAYER',
                IconStr: 'LockOpenIcon',
                page: {name: INITIALIZE_PLAYER, title: "INITIALIZE_PLAYER",},
              },
            ],
          },
          {
            label: 'Downward',
            IconStr: 'ShieldCheckIcon',
            page: {name: GAME_ENGINE_INTERFACE, title: "Downward",},
            children: [
              {
                label: 'INITIAL_DATA',
                IconStr: 'LockOpenIcon',
                page: {name: INITIAL_DATA, title: "INITIAL_DATA",},
              },
              {
                label: 'CURRENT_BALANCE',
                IconStr: 'LockOpenIcon',
                page: {name: CURRENT_BALANCE, title: "CURRENT_BALANCE",},
              },
              {
                label: 'PLACE_YOUR_BETS',
                IconStr: 'LockOpenIcon',
                page: {name: PLACE_YOUR_BETS, title: "PLACE_YOUR_BETS",},
              },
              {
                label: 'CARD',
                IconStr: 'LockOpenIcon',
                page: {name: CARD, title: "CARD",},
              },
              {
                label: 'CANCEL_LAST_CARD',
                IconStr: 'LockOpenIcon',
                page: {name: CANCEL_LAST_CARD, title: "CANCEL_LAST_CARD",},
              },
              {
                label: 'GAME_RESULT',
                IconStr: 'LockOpenIcon',
                page: {name: GAME_RESULT, title: "GAME_RESULT",},
              },
              {
                label: 'SHUFFLE',
                IconStr: 'LockOpenIcon',
                page: {name: SHUFFLE, title: "SHUFFLE",},
              },
              {
                label: 'NO_MORE_BETS',
                IconStr: 'LockOpenIcon',
                page: {name: NO_MORE_BETS, title: "NO_MORE_BETS",},
              },
            ],
          },
        ],
      },
    ],
};

export default handleActions(
  {
    [testActions.page.set]: (state, { payload, }) => ({ ...state, page: payload, }),
    [testActions.test.set]: (state, {payload} ) => ({ ...state, open: payload }), 
    [testActions.test.toggle]: (state, ) => ({ ...state, open: !state.open }), 
  },
  INITIAL_STATE,
);
