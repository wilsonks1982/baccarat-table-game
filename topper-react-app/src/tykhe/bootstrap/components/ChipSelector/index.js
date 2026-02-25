function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

import React, { useMemo, useCallback } from 'react';
import { object, array, func, number } from 'prop-types';
import { connect } from 'react-redux';
import { applySpec } from 'ramda';
import { ChipSelector } from '../../../components';
import { useAmount } from '../../hooks';
import { validatedChipsSelector, selectedChipSelector } from '../../store/selectors';
import gameActions from '../../store/actions/game';

function ConnectedChipSelector({
  chipSize,
  chips,
  selectedChip,
  selectChip,
  onChange,
  className,
  ...props
}) {
  const amountChips = useMemo(() => chips.reduce((acc, curr, i) => ({ ...acc,
    [i]: {
      value: curr.value,
      type: 'chip'
    }
  }), {}), [chips]);
  const values = useAmount({
    values: amountChips
  });
  const formattedChips = useMemo(() => chips.map((chip, i) => ({ ...chip,
    displayValue: values[i],
    size: chipSize
  })), [chipSize, chips, values]);
  const handleOnChange = useCallback((chip, open) => {
    onChange(chip, open);
    selectChip(chip, open);
  }, [onChange, selectChip]);
  return /*#__PURE__*/React.createElement(ChipSelector, _extends({
    chips: formattedChips,
    selected: selectedChip,
    onChange: handleOnChange,
    view: "default",
    className: className
  }, props));
}

ConnectedChipSelector.defaultProps = {
  onChange: () => {},
  selectChip: () => {}
};
ConnectedChipSelector.propTypes = {
  chips: array,
  selectedChip: object,
  selectChip: func,
  onChange: func,
  chipSize: number
};
const mapStateToProps = applySpec({
  chips: validatedChipsSelector,
  selectedChip: selectedChipSelector
});
const mapDispatchToProps = {
  selectChip: gameActions.selectChip.request
};
export default connect(mapStateToProps, mapDispatchToProps)(ConnectedChipSelector);