import { connect, } from 'react-redux';

import { selectors, } from '../../../tykhe/bootstrap';
import { SvgRoadComponent, } from '../../../tykhe/components';

import PreviewContext from '../../contexts/preview';
import { smallRoadSelector, roadsPreviewsSelector, } from '../../store/selectors/roads';
import { SMALL, } from '../../constants/strings';

const { gameIdSelector, } = selectors;

const mstp = (state, { gridCellSpan = 2, ...props }) => ({
  road: smallRoadSelector(state),
  previews: roadsPreviewsSelector(state),
  gameId: gameIdSelector(state),
  gridCellSpan,
  PreviewContext,
  ...props,
  role: SMALL,
  'data-e2e': 'small-road',
});

export default connect(mstp)(SvgRoadComponent);
