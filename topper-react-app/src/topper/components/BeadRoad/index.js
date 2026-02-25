import { connect, } from 'react-redux';

import { selectors, } from '../../../tykhe/bootstrap';
import { SvgRoadComponent, } from '../../../tykhe/components';

import PreviewContext from '../../contexts/preview';
import { beadRoadSelector, roadsPreviewsSelector, } from '../../store/selectors/roads';
import { BEAD, } from '../../constants/strings';

const { gameIdSelector, } = selectors;

const mstp = (state, { gridCellSpan = 1, ...props }) => ({
  road: beadRoadSelector(state),
  previews: roadsPreviewsSelector(state),
  gameId: gameIdSelector(state),
  gridCellSpan,
  PreviewContext,
  ...props,
  role: BEAD,
  'data-e2e': 'bead-road',
});

export default connect(mstp)(SvgRoadComponent);
