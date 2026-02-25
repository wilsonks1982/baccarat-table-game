export var TIME_PATTERNS = {
  HOURS: 'hh',
  MINUTES: 'mm',
  SECONDS: 'ss',
  PERIOD: 'a'
};
var TIMEFORMAT_VALIDATOR = /^hh:mm:ss(\sa)?$|^hh:mm(\sa)?$|^mm:ss$|^hh(\sa)?$|^mm$|^ss$/;
/**
 * Custom prop validator for time format pattern
 * */

export var timeFormatPattern = function timeFormatPattern(props, propName, componentName) {
  var regex = new RegExp(TIMEFORMAT_VALIDATOR, 'gm');
  var propValue = props[propName];

  if (propValue == null || regex.test(propValue)) {
    return null;
  }

  return new Error("Invalid prop ".concat(propName, " supplied to ").concat(componentName, ".") + " Format should respect pattern form ".concat(TIME_PATTERNS.HOURS, ":").concat(TIME_PATTERNS.MINUTES, ":").concat(TIME_PATTERNS.SECONDS));
};