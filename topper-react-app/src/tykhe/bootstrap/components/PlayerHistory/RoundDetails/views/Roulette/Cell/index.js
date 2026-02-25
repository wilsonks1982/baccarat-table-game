function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

/* eslint-disable eqeqeq, react/prop-types */
import React from 'react';
import { cx } from '@emotion/css';
import { bool, number, object, oneOf } from 'prop-types';
import { getColorByIndex } from './utils';
import { Container, redCellClassName, blackCellClassName, greenCellClassName, activeClassName, disabledClassName } from './style';
import { SIZES, COLORS } from './constants';
const backgroundMap = {
  RED: COLORS.BG_RED,
  BLACK: COLORS.BG_BLACK,
  GREEN: COLORS.BG_GREEN
};

const Cell = ({
  children,
  color,
  style,
  size,
  active,
  disabled,
  className,
  'data-e2e': dataE2e = `cell-${children}`,
  ...props
}) => /*#__PURE__*/React.createElement(Container, _extends({
  "data-e2e": dataE2e,
  style: { ...{
      width: size,
      height: size,
      ...(active && {
        background: backgroundMap[color]
      })
    },
    ...style
  },
  className: cx({
    [redCellClassName]: color === 'RED',
    [blackCellClassName]: color === 'BLACK',
    [greenCellClassName]: color === 'GREEN',
    [activeClassName]: active,
    [disabledClassName]: disabled
  }, className)
}, props), children == 37 ? '00' : children);

Cell.propTypes = {
  active: bool,
  disabled: bool,
  size: number,
  color: oneOf(['RED', 'BLACK', 'GREEN']),
  style: object
};
Cell.defaultProps = {
  active: false,
  size: SIZES.NUMBER
};

Cell.getNumberColor = no => getColorByIndex(no + 100);

export default Cell;