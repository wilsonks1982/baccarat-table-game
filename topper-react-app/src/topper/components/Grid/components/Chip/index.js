/* eslint-disable max-len */
import React, { useMemo, } from 'react';
import {
  string, array, object, number, bool,
} from 'prop-types';
import { applySpec, } from 'ramda';
import { connect, } from 'react-redux';

import { Chip as BaseChip, } from '../../../../../tykhe/primitives';
import { selectors, AmountProvider, } from '../../../../../tykhe/bootstrap';
import { currentBetsSelector, } from '../../../../store/selectors/bets';

const { chipsSelector, } = selectors;

const getChipByBetValue = (chips, value) => chips.reduce((acc, chip) => (chip.value <= value ? chip : acc));

const Chip = ({ betType, size, chips, bets, transform, ...rest }) => {
  const { value = 0, valid = false, } = bets[betType] || {};
  const chip = useMemo(() => getChipByBetValue(chips, value), [ chips, value, ]);
  const formatValue = { displayValue: { value, type: 'chip', }, };

  if (!value) {
    return null;
  }

  return (
    <AmountProvider values={formatValue}>
      {({ displayValue, }) => (
        <BaseChip
          {...chip}
          {...{ size, value, displayValue, }}
          {...rest}
          style={{ opacity: valid ? 1 : 0.25, ...rest.style, }}
        />
      )}
    </AmountProvider>
  );
};

Chip.propTypes = {
  betType: string,
  chips: array,
  bets: object,
  size: number,
  value: number,
  transform: string,
  valid: bool,
};

Chip.defaultProps = {
  size: 30,
};

const mapStateToProps = applySpec({
  chips: chipsSelector,
  bets: currentBetsSelector,
});

export default connect(mapStateToProps)(Chip);
