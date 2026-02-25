import { createSelector } from 'reselect';
import { handleActions } from 'redux-actions';
import { propOr } from 'ramda';
import update from 'immutability-helper';
import actions from '../../actions/pfm/chat';
// import { menuWidgetSelector } from '../selectors';
export const menuSelector = propOr({}, 'menu');
export const menuWidgetSelector = createSelector(menuSelector, propOr({}, 'widget'));

import { ROOM, SUPPORT } from '../../constants/chat';
const chatTypeMap = {
  [ROOM]: 'room',
  [SUPPORT]: 'support'
};
const widgetKeyMap = {
  [SUPPORT]: 'liveSupport',
  [ROOM]: 'chat'
};
export default ((s, a, globalState) => handleActions({
  [actions.message.set]: (state, {
    payload
  }) => {
    const menuWidget = menuWidgetSelector(globalState);

    if (Array.isArray(payload)) {
      const updates = payload.reduce((acc, m) => {
        const key = chatTypeMap[m.chat];
        const widgetKey = widgetKeyMap[m.chat];
        acc[key] = acc[key] || {
          messages: {
            $push: []
          }
        };
        acc[key].messages.$push.push({ ...m,
          unread: !menuWidget.drawer || menuWidget.key !== widgetKey
        });
        return acc;
      }, {});
      return update(state, updates);
    }

    const widgetKey = widgetKeyMap[payload.chat];
    return update(state, {
      [chatTypeMap[payload.chat]]: {
        messages: {
          $push: [{ ...payload,
            unread: !menuWidget.drawer || menuWidget.key !== widgetKey
          }]
        }
      }
    });
  },
  [actions.message.read]: (state, {
    payload
  }) => {
    var _state$chatTypeMap$pa, _state$chatTypeMap$pa2, _state$chatTypeMap$pa3;

    return { ...state,
      [chatTypeMap[payload.chat]]: { ...state[chatTypeMap[payload.chat]],
        messages: (_state$chatTypeMap$pa = state[chatTypeMap[payload.chat]]) === null || _state$chatTypeMap$pa === void 0 ? void 0 : (_state$chatTypeMap$pa2 = _state$chatTypeMap$pa.messages) === null || _state$chatTypeMap$pa2 === void 0 ? void 0 : (_state$chatTypeMap$pa3 = _state$chatTypeMap$pa2.map) === null || _state$chatTypeMap$pa3 === void 0 ? void 0 : _state$chatTypeMap$pa3.call(_state$chatTypeMap$pa2, m => ({ ...m,
          unread: false
        }))
      }
    };
  },
  [actions.roomJoin.request]: (state, {
    payload: {
      tableId
    }
  }) => ({ ...state,
    tableId: tableId || state.tableId
  }),
  [actions.roomJoin.success]: state => ({ ...state,
    [chatTypeMap[ROOM]]: {
      messages: []
    },
    [chatTypeMap[SUPPORT]]: {
      messages: []
    }
  }),
  [actions.roomJoin.failure]: () => ({}),
  [actions.roomLeave.success]: () => ({}),
  [actions.rosterUpdate.set]: (state, {
    payload
  }) => ({ ...state,
    roster: payload
  }),
  [actions.mute.toggle]: state => ({ ...state,
    mute: !state.mute
  }),
  [actions.mute.set]: (state, {
    payload
  }) => ({ ...state,
    mute: payload
  })
}, {
  mute: false
})(s, a));