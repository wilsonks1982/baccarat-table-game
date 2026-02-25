var _CARD_SIZES;

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

export var CARD_TYPES = {
  REGULAR: 'regular',
  SMALL: 'small'
};
export var CARD_SIZES = (_CARD_SIZES = {}, _defineProperty(_CARD_SIZES, CARD_TYPES.REGULAR, {
  WIDTH: 144,
  HEIGHT: 208
}), _defineProperty(_CARD_SIZES, CARD_TYPES.SMALL, {
  WIDTH: 23,
  HEIGHT: 34
}), _CARD_SIZES);