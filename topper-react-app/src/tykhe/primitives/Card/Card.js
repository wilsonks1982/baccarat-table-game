var _excluded = ["name", "value", "data-e2e", "type"];

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

import React, { lazy, memo, Suspense, useMemo } from 'react';
import { values } from 'ramda';
import { number, oneOfType, oneOf, string } from 'prop-types';
import { CARD_TYPES, CARD_SIZES } from './constants';
/**
 * @param {string} name Value and color concatenated (ex: 2c, 7d)
 * @param {string} [type="regular"] Can be one of the two: "regular" or "small"
 */

function importCard(_ref) {
  var name = _ref.name,
      _ref$type = _ref.type,
      type = _ref$type === void 0 ? CARD_TYPES.REGULAR : _ref$type;
  if (!name) return Promise.resolve({
    default: function _default() {
      return null;
    }
  });

  switch (type) {
    case CARD_TYPES.REGULAR:
      return import("./cards/".concat(name.toLowerCase(), ".js"));

    case CARD_TYPES.SMALL:
      return import("./smallCards/".concat(name.toLowerCase(), ".js"));

    default:
      return Promise.resolve({
        default: function _default() {
          return null;
        }
      });
  }
}
/**
 * Imports all cards of the provided type
 * @param {string} [type="regular"] Can be one of the two: "regular" or "small"
 */


function importAll() {
  var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : CARD_TYPES.REGULAR;

  switch (type) {
    case CARD_TYPES.REGULAR:
      return import('./cards');

    case CARD_TYPES.SMALL:
      return import('./smallCards');

    default:
      return Promise.resolve({
        default: function _default() {
          return null;
        }
      });
  }
}

var getCard = function getCard(_ref2) {
  var name = _ref2.name,
      type = _ref2.type;
  return /*#__PURE__*/lazy(function () {
    return importCard({
      name: name,
      type: type
    });
  });
};

var Card = /*#__PURE__*/memo(function (_ref3) {
  var name = _ref3.name,
      value = _ref3.value,
      _ref3$dataE2e = _ref3['data-e2e'],
      dataE2e = _ref3$dataE2e === void 0 ? 'card' : _ref3$dataE2e,
      type = _ref3.type,
      props = _objectWithoutProperties(_ref3, _excluded);

  var BaseCard = getCard({
    name: name,
    type: type
  });
  var viewBox = useMemo(function () {
    var _CARD_SIZES$type = CARD_SIZES[type],
        WIDTH = _CARD_SIZES$type.WIDTH,
        HEIGHT = _CARD_SIZES$type.HEIGHT;
    return "0 0 ".concat(WIDTH, " ").concat(HEIGHT);
  }, [type]);
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: viewBox,
    "data-e2e": dataE2e,
    "data-name": name,
    "data-value": value,
    "data-type": type
  }, props), /*#__PURE__*/React.createElement(Suspense, {
    fallback: null
  }, /*#__PURE__*/React.createElement(BaseCard, null)));
});
Card.propTypes = {
  name: string,
  type: oneOf(values(CARD_TYPES)),
  value: oneOfType([number, string]),
  'data-e2e': string
};
Card.defaultProps = {
  name: '',
  type: CARD_TYPES.REGULAR,
  value: 0
};
Card.preload = importCard;
Card.preloadAll = importAll;
/**
 * @type {number}
 * @deprecated Use `Card.CARD_SIZES` together with `Card.CARD_TYPES` instead
 * */

Card.WIDTH = CARD_SIZES[CARD_TYPES.REGULAR].WIDTH;
Card.HEIGHT = CARD_SIZES[CARD_TYPES.REGULAR].HEIGHT;
Card.WIDTH_SMALL = CARD_SIZES[CARD_TYPES.SMALL].WIDTH;
Card.HEIGHT_SMALL = CARD_SIZES[CARD_TYPES.SMALL].HEIGHT;
Card.CARD_SIZES = CARD_SIZES;
Card.CARD_TYPES = CARD_TYPES;
export default Card;