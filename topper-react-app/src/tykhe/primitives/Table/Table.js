var _excluded = ["rows"];

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

import React from 'react';
import { array, arrayOf } from 'prop-types';
import { cx } from '@emotion/css';
import Bowser from '../Bowser/Bowser';
import { StyledTable, mobileStyles } from './style';

var Table = function Table(_ref) {
  var rows = _ref.rows,
      props = _objectWithoutProperties(_ref, _excluded);

  return /*#__PURE__*/React.createElement(Bowser, null, function (_ref2) {
    var mobile = _ref2.mobile,
        tablet = _ref2.tablet;
    var isHandheld = !!(tablet || mobile);
    return /*#__PURE__*/React.createElement(StyledTable, _extends({}, props, {
      className: cx(_defineProperty({}, mobileStyles, isHandheld))
    }), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, rows[0].map(function (col, index) {
      return /*#__PURE__*/React.createElement("th", {
        key: index
      }, col);
    }))), /*#__PURE__*/React.createElement("tbody", null, rows.slice(1).map(function (row, index) {
      return /*#__PURE__*/React.createElement("tr", {
        key: index
      }, row.map(function (col, i) {
        return /*#__PURE__*/React.createElement("td", {
          key: i
        }, col);
      }));
    })));
  });
};

Table.propTypes = {
  rows: arrayOf(array).isRequired
};
export default Table;