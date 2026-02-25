import { connect, } from 'react-redux';

import { selectors, } from '../../../tykhe/bootstrap';
import { SvgRoadComponent, } from '../../../tykhe/components';

import PreviewContext from '../../contexts/preview';
import { cockroachRoadSelector, roadsPreviewsSelector, } from '../../store/selectors/roads';
import { COCKROACH, } from '../../constants/strings';

const { gameIdSelector, } = selectors;

const mstp = (state, { gridCellSpan = 2, ...props }) => ({
  road: cockroachRoadSelector(state),
  previews: roadsPreviewsSelector(state),
  gameId: gameIdSelector(state),
  gridCellSpan,
  PreviewContext,
  ...props,
  role: COCKROACH,
  'data-e2e': 'cockroach-road',
});

export default connect(mstp)(SvgRoadComponent);
