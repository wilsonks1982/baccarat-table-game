import { connect, } from 'react-redux';

import { selectors, } from '../../../tykhe/bootstrap';
import { SvgRoadComponent, } from '../../../tykhe/components';

import PreviewContext from '../../contexts/preview';
import { bigRoadSelector, roadsPreviewsSelector, } from '../../store/selectors/roads';
import { BIG, } from '../../constants/strings';

const { gameIdSelector, } = selectors;

const mstp = (state, { gridCellSpan = 1, ...props }) => ({
  road: bigRoadSelector(state),
  previews: roadsPreviewsSelector(state),
  gameId: gameIdSelector(state),
  gridCellSpan,
  PreviewContext,
  ...props,
  role: BIG,
  'data-e2e': 'big-road',
});

export default connect(mstp)(SvgRoadComponent);
