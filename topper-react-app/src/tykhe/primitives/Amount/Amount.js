function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

import { object, string, oneOf, shape, oneOfType, objectOf, number } from 'prop-types';
import { isNil, isObject, formatAmount } from '../../utils';
import { AMOUNT_TYPES, AMOUNT_FORMAT_TYPES } from '../../constants/es';
import { map, toPairs, compose, merge, reduce } from 'ramda';
/**
 * @deprecated
 * Use hook variant instead
 */

var Amount = function Amount(_ref) {
  var children = _ref.children,
      values = _ref.values,
      format = _ref.format,
      currency = _ref.currency;

  if (isNil(values) || !isObject(values)) {
    return null;
  }

  var displayValues = compose(reduce(merge, {}), map(function (_ref2) {
    var _ref3 = _slicedToArray(_ref2, 2),
        key = _ref3[0],
        _ref3$ = _ref3[1],
        value = _ref3$.value,
        type = _ref3$.type,
        showCurrencySymbol = _ref3$.showCurrencySymbol,
        showCurrencyCode = _ref3$.showCurrencyCode;

    return _defineProperty({}, key, formatAmount(value, type, format, currency, showCurrencySymbol, showCurrencyCode));
  }), toPairs)(values);
  return children(displayValues);
};

Amount.formatAmount = formatAmount;
Amount.AMOUNT_TYPES = AMOUNT_TYPES;
Amount.AMOUNT_FORMAT_TYPES = AMOUNT_FORMAT_TYPES;
var valueType = shape({
  value: oneOfType([number, string]),
  type: oneOf(Object.values(AMOUNT_TYPES))
});
Amount.propTypes = {
  values: objectOf(valueType).isRequired,
  format: object.isRequired,
  type: string,
  currency: string
};
export default Amount;