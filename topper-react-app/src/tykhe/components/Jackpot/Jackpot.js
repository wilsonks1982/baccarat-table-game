var _excluded = ["title", "tooltip", "icon", "withChip", "chipProps", "tickerProps"],
    _excluded2 = ["targetRef"];

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

import React from 'react';
import { cx } from '@emotion/css';
import { string, object, bool } from 'prop-types';
import { Tooltip, Icon } from '../../primitives';
import { Container, Heading, chipClassName } from './style';
import { Ticker } from './Ticker';
import { Chip } from './Chip';
import { Winner } from './Winner';
import { ChipLabel } from './ChipLabel';

var Jackpot = function Jackpot(_ref) {
  var title = _ref.title,
      tooltip = _ref.tooltip,
      icon = _ref.icon,
      withChip = _ref.withChip,
      chipProps = _ref.chipProps,
      tickerProps = _ref.tickerProps,
      rest = _objectWithoutProperties(_ref, _excluded);

  return /*#__PURE__*/React.createElement(Container, rest, /*#__PURE__*/React.createElement(Heading, null, title), /*#__PURE__*/React.createElement(Ticker, tickerProps), icon && /*#__PURE__*/React.createElement(Tooltip, tooltip, function (_ref2) {
    var targetRef = _ref2.targetRef,
        callbacks = _objectWithoutProperties(_ref2, _excluded2);

    return /*#__PURE__*/React.createElement(Icon, _extends({
      innerRef: targetRef
    }, callbacks, icon));
  }), withChip && /*#__PURE__*/React.createElement(Chip, _extends({}, chipProps, {
    className: cx(chipClassName, chipProps.className)
  })));
};

Jackpot.propTypes = {
  title: string,
  tooltip: object,
  icon: object,
  withChip: bool,
  chipProps: object,
  tickerProps: object
};
Jackpot.defaultProps = {
  title: '',
  withChip: false,
  chipProps: {},
  tickerProps: {}
};
Jackpot.Winner = Winner;
Jackpot.Chip = Chip;
Jackpot.Ticker = Ticker;
Jackpot.ChipLabel = ChipLabel;
export default Jackpot;