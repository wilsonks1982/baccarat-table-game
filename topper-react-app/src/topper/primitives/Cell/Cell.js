/* eslint-disable eqeqeq */
import React from 'react';
import { cx, } from '@emotion/css';
import {
  bool, number, object, oneOf,
} from 'prop-types';

import { getColorByIndex, } from '../../util/betUtils';
import {
  Container,
  redCellClassName,
  blackCellClassName,
  greenCellClassName,
  activeClassName,
  disabledClassName,
} from './style';
import { SIZES, COLORS, } from './constants';

const backgroundMap = {
  RED: COLORS.BG_RED,
  BLACK: COLORS.BG_BLACK,
  GREEN: COLORS.BG_GREEN,
};

const Cell = ({ children, color, style, size, fontSize = SIZES.fontSize , active, disabled, className, ...props }) => (
  <Container
    data-name="cell"
    style={{
      ...{ width: size, height: size, fontSize: fontSize, ...(active && { background: backgroundMap[color], }), },
      ...style,
    }}
    className={cx(
      {
        [redCellClassName]: color === 'RED',
        [blackCellClassName]: color === 'BLACK',
        [greenCellClassName]: color === 'GREEN',
        [activeClassName]: active,
        [disabledClassName]: disabled,
      },
      className
    )}
    {...props}
  >
    {children == 37 ? '00' : children}
  </Container>
);

Cell.propTypes = {
  active: bool,
  disabled: bool,
  size: number,
  color: oneOf([ 'RED', 'BLACK', 'GREEN', ]),
  style: object,
};

Cell.defaultProps = {
  active: false,
  size: SIZES.NUMBER,
};

Cell.getNumberColor = (no) => getColorByIndex(no + 100);

export default Cell;
