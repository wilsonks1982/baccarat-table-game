// function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

import React from 'react';
import { compose, reduce, merge, map, toPairs } from 'ramda';
import { connect } from 'react-redux';
import { func, object, string } from 'prop-types';
import { formatAmount, isObject, isNil } from '../utils';
import { formatSelector, userCurrencySelector } from '../store/selectors';

function Amount({
  children,
  values,
  format,
  currency
}) {
  if (isNil(values) || !isObject(values)) {
    return null;
  }

  const displayValues = compose(reduce(merge, {}), map(([key, {
    value,
    type,
    showCurrencySymbol,
    showCurrencyCode
  }]) => ({
    [key]: formatAmount(value, type, format, currency, showCurrencySymbol, showCurrencyCode)
  })), toPairs)(values);

  return children(displayValues);
}
/**
 * AmountProvider connects to the store and passes
 * format and currency props to the <Amount/> primitive
 */

const AmountProvider = ({
  children,
  format,
  currency,
  ...rest
}) => 

// /*#__PURE__*/React.createElement(Amount, _extends({
//   format: format,
//   currency: currency
// }, rest), children);

{return <Amount format={format} currency={currency} {...rest}></Amount>}

AmountProvider.propTypes = {
  children: func,
  format: object,
  currency: string
};

const mapStateToProps = state => ({
  format: formatSelector(state),
  currency: userCurrencySelector(state)
});

export default connect(mapStateToProps)(AmountProvider);