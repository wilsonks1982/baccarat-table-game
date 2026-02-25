function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }

import { string, number, object, oneOfType } from 'prop-types';
import { isNil } from 'ramda';
import { TIME_PATTERNS, timeFormatPattern } from './utils';
/**
 * Component that displays given timestamp as time in 'hh:mm:ss a' format
 * Can also receive children as render prop
 */

var formatters = {
  hh: function hh(date, period) {
    return "".concat(period && date.getHours() > 12 ? date.getHours() % 12 : date.getHours()).padStart(2, '0');
  },
  mm: function mm(date) {
    return "".concat(date.getMinutes()).padStart(2, '0');
  },
  ss: function ss(date) {
    return "".concat(date.getSeconds()).padStart(2, '0');
  }
};

var getPeriod = function getPeriod(date) {
  return date.getHours() >= 12 ? 'PM' : 'AM';
};

var extractTimeWithPattern = function extractTimeWithPattern(format, timestamp) {
  var date = _typeof(timestamp) === 'object' ? {
    getHours: function getHours() {
      return timestamp.hours;
    },
    getMinutes: function getMinutes() {
      return timestamp.minutes;
    },
    getSeconds: function getSeconds() {
      return timestamp.seconds;
    }
  } : new Date(timestamp);
  var period = format.includes(TIME_PATTERNS.PERIOD) ? getPeriod(date) : null;
  var sanitizedFormat = period ? format.split(' ')[0] : format; // extract time according to given format

  var timeArr = sanitizedFormat.split(':').map(function (part) {
    return formatters[part](date, period);
  });
  return timeArr.join(':') + (period ? period.padStart(3, ' ') : '');
};

function TimeFormat(props) {
  var format = props.format,
      timestamp = props.timestamp,
      time = props.time,
      milliseconds = props.milliseconds,
      children = props.children;
  var timeDisplay = extractTimeWithPattern(format.toLowerCase(), isNil(time) ? timestamp : time);
  return isNil(children) ? timeDisplay : children({
    timeDisplay: timeDisplay,
    milliseconds: milliseconds
  });
}

TimeFormat.propTypes = {
  format: timeFormatPattern,
  milliseconds: number,
  timestamp: oneOfType([string, number, object]),
  time: object
};
TimeFormat.defaultProps = {
  format: "".concat(TIME_PATTERNS.HOURS, ":").concat(TIME_PATTERNS.MINUTES, ":").concat(TIME_PATTERNS.SECONDS),
  timestamp: Date.now()
};
export default TimeFormat;