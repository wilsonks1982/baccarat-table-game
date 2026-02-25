import { of, EMPTY, } from 'rxjs';
import { equals, } from 'ramda';

import { statisticsDataSelector, } from '../../../selectors/statistics';
import { statistics, } from '../../../actions/statistics';

export default function handleStatisticsData(socketMessage, state) {
  const { PoolData, } = socketMessage;

  const currentData = statisticsDataSelector(state);

  return equals(PoolData, currentData)
    ? EMPTY
    : of(statistics.set({ poolData: PoolData, }));
}
