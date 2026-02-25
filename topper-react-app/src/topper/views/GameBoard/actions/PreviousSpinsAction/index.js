import React from 'react';
import { cx, } from '@emotion/css';
import { bool, } from 'prop-types';

import { PreviousSpinsStack, } from '../../../../components';
import { SIZES, } from '../../../../components/PreviousSpinsStack/constants';

import { portraitClassName, } from './style';

const PreviousSpinsAction = ({ hidden, className, ...props }) => (
  <PreviousSpinsStack
    count={10}
    orientation="portrait"
    cellSize={SIZES.MOBILE_PORTRAIT}
    highlightCellSize={SIZES.MOBILE_PORTRAIT_HIGHLIGHT}
    className={cx(portraitClassName, className)}
    {...props}
  />
);

PreviousSpinsAction.propTypes = { hidden: bool, };

export default PreviousSpinsAction;
