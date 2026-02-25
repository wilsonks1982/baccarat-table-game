var _excluded = ["role", "road", "columns", "rows", "minColumns", "previews", "gridCellSpan", "zoomed", "dispatch", "innerRef", "withBackground", "PreviewContext", "data-e2e", "gameId"];

var _itemMap;

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }

function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

/* eslint-disable react/prop-types */
import React, { memo, useLayoutEffect, useRef, useMemo, useContext } from 'react';
import { cx } from '@emotion/css';
import { range } from 'ramda';
import { BAC_COLORS } from '../../constants/es';
import { BEAD, BIG, BIG_EYE, SMALL, COCKROACH } from './constants';
import Circle from './Circle';
import Ring from './Ring';
import Slash from './Slash';
import Dot from './Dot';
import { fadeInClassName, pulseClassName } from './style';

var importLazy = require('import-lazy'); // eslint-disable-next-line global-require


var anime = importLazy(function () {
  return require('animejs');
})();
var itemMap = (_itemMap = {}, _defineProperty(_itemMap, BEAD, Circle), _defineProperty(_itemMap, BIG, Ring), _defineProperty(_itemMap, BIG_EYE, Ring), _defineProperty(_itemMap, SMALL, Circle), _defineProperty(_itemMap, COCKROACH, Slash), _itemMap);

function getXOffset(_ref) {
  var fixedColumns = _ref.fixedColumns,
      firstEmptyColumn = _ref.firstEmptyColumn,
      zoomed = _ref.zoomed;
  if (!zoomed) return firstEmptyColumn < fixedColumns ? 0 : fixedColumns - (firstEmptyColumn + 1);
  if (firstEmptyColumn < zoomed) return 0;
  return zoomed - firstEmptyColumn - 1;
}

function SvgRoadComponent(_ref2) {
  var role = _ref2.role,
      _ref2$road = _ref2.road,
      rows = _ref2$road.rows,
      columns = _ref2$road.columns,
      items = _ref2$road.items,
      firstEmptyColumn = _ref2$road.firstEmptyColumn,
      fixedColumns = _ref2.columns,
      fixedRows = _ref2.rows,
      _ref2$minColumns = _ref2.minColumns,
      minColumns = _ref2$minColumns === void 0 ? 96 : _ref2$minColumns,
      previews = _ref2.previews,
      gridCellSpan = _ref2.gridCellSpan,
      zoomed = _ref2.zoomed,
      dispatch = _ref2.dispatch,
      innerRef = _ref2.innerRef,
      withBackground = _ref2.withBackground,
      _ref2$PreviewContext = _ref2.PreviewContext,
      PreviewContext = _ref2$PreviewContext === void 0 ? /*#__PURE__*/React.createContext() : _ref2$PreviewContext,
      dataE2e = _ref2['data-e2e'],
      gameId = _ref2.gameId,
      props = _objectWithoutProperties(_ref2, _excluded);

  var ownRef = useRef(null);
  var svgRef = innerRef || ownRef;
  var zoomRef = useRef(null);

  var _ref3 = useContext(PreviewContext) || {},
      previewPlayer = _ref3.preview;

  fixedColumns = fixedColumns || columns;
  fixedRows = fixedRows || rows;
  var minColumnsCount = minColumns < columns ? columns : minColumns;
  var rowsCount = fixedRows > rows ? fixedRows : rows;
  var columnsCount = fixedColumns > minColumnsCount ? fixedColumns : minColumnsCount;
  rowsCount += rowsCount % gridCellSpan;
  columnsCount += columnsCount % gridCellSpan;
  var Item = itemMap[role];
  var ITEM_TEXT_COLOR = useMemo(function () {
    return role === BIG ? '#FFF' : undefined;
  }, [role]);
  var placeholdersCoordinates = useMemo(function () {
    var itemsPositions = items.map(function (_ref4) {
      var coordinates = _ref4.coordinates;
      return coordinates[0] + coordinates[1] * fixedRows;
    });
    var coordinates = [];
    var nbColumns = Math.max(fixedColumns, columns);
    var forPreviewExcluded = false;
    range(0, fixedRows).forEach(function (_y) {
      return range(0, nbColumns).forEach(function (_x) {
        var placeholderPosition = _y + _x * fixedRows;

        if (itemsPositions.includes(placeholderPosition)) {
          return;
        }

        if (!forPreviewExcluded && previewPlayer && previews[previewPlayer][role]) {
          var previewCoordinates = previews[previewPlayer][role].coordinates;

          if (placeholderPosition === previewCoordinates[0] + previewCoordinates[1] * fixedRows) {
            forPreviewExcluded = true;
            return;
          }
        }

        coordinates.push([_y, _x]);
      });
    });
    return coordinates;
  }, [items, role, fixedRows, fixedColumns, columns, previewPlayer, previews]);
  useLayoutEffect(function () {
    var xOffset = getXOffset({
      fixedColumns: fixedColumns,
      columnsCount: columnsCount,
      firstEmptyColumn: firstEmptyColumn,
      zoomed: zoomed
    });
    anime.default({
      targets: zoomRef.current,
      x: xOffset + xOffset % gridCellSpan,
      easing: 'linear',
      duration: 300
    });
  }, [placeholdersCoordinates, zoomed, items, columnsCount, fixedColumns, firstEmptyColumn, gridCellSpan]);
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 ".concat(fixedColumns || columnsCount, " ").concat(fixedRows || rowsCount),
    ref: svgRef
  }, props), /*#__PURE__*/React.createElement("svg", {
    ref: zoomRef,
    viewBox: "0 0 ".concat(columnsCount, " ").concat(rowsCount),
    x: "0",
    y: "0",
    width: columnsCount,
    height: rowsCount,
    "data-e2e": dataE2e,
    "data-hands-count": items.length
  }, withBackground && /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "0",
    fill: BAC_COLORS.GAME_BOARD_BG_COLOR_WITH_OPACITY,
    width: columnsCount,
    height: rowsCount
  }), placeholdersCoordinates.map(function (_ref5) {
    var _ref6 = _slicedToArray(_ref5, 2),
        _y = _ref6[0],
        _x = _ref6[1];

    return /*#__PURE__*/React.createElement(Dot, {
      key: "".concat(_y, "-").concat(_x),
      coordinates: [_y, _x]
    });
  }), items.map(function (item) {
    return /*#__PURE__*/React.createElement(Item, _extends({
      key: item.roundId
    }, item, {
      className: fadeInClassName,
      gameId: gameId,
      textColor: ITEM_TEXT_COLOR
    }));
  }), previewPlayer && previews[previewPlayer][role] && /*#__PURE__*/React.createElement(Item, _extends({}, previews[previewPlayer][role], {
    className: cx(fadeInClassName, pulseClassName),
    gameId: gameId
  }))));
}

export default /*#__PURE__*/memo(SvgRoadComponent);