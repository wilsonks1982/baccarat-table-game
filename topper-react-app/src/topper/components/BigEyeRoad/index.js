import { connect, } from 'react-redux';

import { selectors, } from '../../../tykhe/bootstrap';
import { SvgRoadComponent, } from '../../../tykhe/components';

import PreviewContext from '../../contexts/preview';
import { bigEyeRoadSelector, roadsPreviewsSelector, } from '../../store/selectors/roads';
import { BIG_EYE, } from '../../constants/strings';

const { gameIdSelector, } = selectors;

const mstp = (state, { gridCellSpan = 2, ...props }) => ({
  road: bigEyeRoadSelector(state),
  previews: roadsPreviewsSelector(state),
  gameId: gameIdSelector(state),
  gridCellSpan,
  PreviewContext,
  ...props,
  role: BIG_EYE,
  'data-e2e': 'big-eye-road',
});

export default connect(mstp)(SvgRoadComponent);
