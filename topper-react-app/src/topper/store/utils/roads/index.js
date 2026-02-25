import { INITIAL_STATE, } from '../../../constants/roads';
import {
  BANKER, BEAD, BIG, BIG_EYE, COCKROACH, PLAYER, SMALL,
} from '../../../constants/strings';

import { plotBeadItems, } from './beadRoad';
import { plotBigItems, } from './bigRoad';
import { plotDerivedItems, } from './derivedRoad';
import { UI_CONFIG, } from '../../../uiConfig';

export * from './helpers';
export * from './bigRoad';
export * from './beadRoad';

export function getRoads(items, prevState = INITIAL_STATE) {
  const { preview, ...state } = prevState;

  return items.reduce(
    (acc, r) => {
      if (typeof r === 'undefined') return acc;

      const bead = plotBeadItems(acc.bead, r);
      const big = plotBigItems(acc.big, r);

      const bigEye = plotDerivedItems({
        startFrom: [ 1, 1, ],
        skip: 0,
        columnsMatrix: big.columnsMatrix,
        name: BIG_EYE,
      })(acc.bigEye, r);

      const small = plotDerivedItems({
        startFrom: [ 1, 2, ],
        skip: 1,
        columnsMatrix: big.columnsMatrix,
        name: SMALL,
      })(acc.small, r);

      const cockroach = plotDerivedItems({
        startFrom: [ 1, 3, ],
        skip: 2,
        columnsMatrix: big.columnsMatrix,
        name: COCKROACH,
      })(acc.cockroach, r);

      return {
        ...acc,
        bead,
        big,
        bigEye,
        small,
        cockroach,
      };
    },
    {
      ...state,
    }
  );
}

function getPlayerPreview() {
  return {
    WinningHand: PLAYER,
    CardHandValue: UI_CONFIG.SIGNS.PLAYER_SIGN,
    roundId: 'preview',
  };
}

function getBankerPreview() {
  return {
    WinningHand: BANKER,
    CardHandValue: UI_CONFIG.SIGNS.BANKER_SIGN,
    roundId: 'preview',
  };
}

export function getPreviews(roads) {
  const player = getRoads([ getPlayerPreview(), ], roads);
  const banker = getRoads([ getBankerPreview(), ], roads);

  return {
    Player: {
      [BEAD]: player.bead.latest,
      [BIG]: player.big.latest,
      [BIG_EYE]: player.bigEye.latest,
      [SMALL]: player.small.latest,
      [COCKROACH]: player.cockroach.latest,
    },
    Banker: {
      [BEAD]: banker.bead.latest,
      [BIG]: banker.big.latest,
      [BIG_EYE]: banker.bigEye.latest,
      [SMALL]: banker.small.latest,
      [COCKROACH]: banker.cockroach.latest,
    },
  };
}

export function previewItem(item) {
  return getRoads(item);
}
