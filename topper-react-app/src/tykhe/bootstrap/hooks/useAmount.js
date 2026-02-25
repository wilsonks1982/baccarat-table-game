import { useMemo } from 'react';
import { compose, reduce, merge, map, toPairs, always, applySpec } from 'ramda';
import { formatAmount } from '../../utils';
import { useAppState } from './useAppState';
import { formatSelector, userCurrencySelector } from '../store/selectors';
const spec = applySpec({
  format: formatSelector,
  currency: userCurrencySelector
});

const getDisplayValues = (format, currency, values) => compose(reduce(merge, {}), map(([key, {
  value,
  type,
  showCurrencySymbol,
  showCurrencyCode
}]) => ({
  [key]: formatAmount(value, type, format, currency, showCurrencySymbol, showCurrencyCode)
})), toPairs)(values);

export function useAmount({
  values,
  predicate = always(true)
}) {
  const [{
    format,
    currency
  }] = useAppState(spec, predicate);
  const displayValues = useMemo(() => getDisplayValues(format, currency, values), [values, format, currency]);
  return displayValues;
}