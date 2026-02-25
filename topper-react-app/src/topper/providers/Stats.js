import { connect, } from 'react-redux';
import { applySpec, } from 'ramda';

import { statsSelector, } from '../store/selectors/roads';

function StatsProvider({ stats, children, }) {
  return children({ stats, });
}

export default connect(
  applySpec({
    stats: statsSelector,
  })
)(StatsProvider);
