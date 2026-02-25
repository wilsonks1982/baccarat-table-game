var _excluded = [
  "id",
  "render",
  "label",
  "icon",
  "subLabel",
  "action",
  "onActionClick",
  "key",
];

function _extends() {
  _extends =
    Object.assign ||
    function (target) {
      for (var i = 1; i < arguments.length; i++) {
        var source = arguments[i];
        for (var key in source) {
          if (Object.prototype.hasOwnProperty.call(source, key)) {
            target[key] = source[key];
          }
        }
      }
      return target;
    };
  return _extends.apply(this, arguments);
}

function _objectWithoutProperties(source, excluded) {
  if (source == null) return {};
  var target = _objectWithoutPropertiesLoose(source, excluded);
  var key, i;
  if (Object.getOwnPropertySymbols) {
    var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
    for (i = 0; i < sourceSymbolKeys.length; i++) {
      key = sourceSymbolKeys[i];
      if (excluded.indexOf(key) >= 0) continue;
      if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
      target[key] = source[key];
    }
  }
  return target;
}

function _objectWithoutPropertiesLoose(source, excluded) {
  if (source == null) return {};
  var target = {};
  var sourceKeys = Object.keys(source);
  var key, i;
  for (i = 0; i < sourceKeys.length; i++) {
    key = sourceKeys[i];
    if (excluded.indexOf(key) >= 0) continue;
    target[key] = source[key];
  }
  return target;
}

function ownKeys(object, enumerableOnly) {
  var keys = Object.keys(object);
  if (Object.getOwnPropertySymbols) {
    var symbols = Object.getOwnPropertySymbols(object);
    enumerableOnly &&
      (symbols = symbols.filter(function (sym) {
        return Object.getOwnPropertyDescriptor(object, sym).enumerable;
      })),
      keys.push.apply(keys, symbols);
  }
  return keys;
}

function _objectSpread(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = null != arguments[i] ? arguments[i] : {};
    i % 2
      ? ownKeys(Object(source), !0).forEach(function (key) {
          _defineProperty(target, key, source[key]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(
          target,
          Object.getOwnPropertyDescriptors(source)
        )
      : ownKeys(Object(source)).forEach(function (key) {
          Object.defineProperty(
            target,
            key,
            Object.getOwnPropertyDescriptor(source, key)
          );
        });
  }
  return target;
}

function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    obj[key] = value;
  }
  return obj;
}

import React, { isValidElement } from "react";
import {
  arrayOf,
  bool,
  func,
  node,
  number,
  object,
  oneOfType,
  shape,
  string,
} from "prop-types";
import { isNil } from "ramda";
import { isObject } from "../../utils";
import { cx } from "@emotion/css";
import Icon from "../Icon/Icon";
import {
  Action,
  Li,
  Primary,
  Secondary,
  Text,
  Ul,
  Visual,
  itemWithDivider,
} from "./style";

var List = function List(props) {
  var _props$items = props.items,
    items = _props$items === void 0 ? [] : _props$items,
    width = props.width,
    height = props.height,
    listClassName = props.listClassName,
    itemClassName = props.itemClassName,
    listStyle = props.listStyle,
    itemStyle = props.itemStyle,
    itemHeight = props.itemHeight,
    showDivider = props.showDivider;

    console.log(`List items are, `)
    console.log(items)
  return /*#__PURE__*/ React.createElement(
    Ul,
    {
      style: _objectSpread(
        _objectSpread(
          _objectSpread(
            {},
            width && {
              width: width,
            }
          ),
          height && {
            height: height,
          }
        ),
        listStyle
      ),
      className: listClassName,
      "data-name": "list",
    },
    items.map(function (_ref, i) {
      var id = _ref.id,
        render = _ref.render,
        label = _ref.label,
        icon = _ref.icon,
        subLabel = _ref.subLabel,
        action = _ref.action,
        onActionClick = _ref.onActionClick,
        key = _ref.key,
        rest = _objectWithoutProperties(_ref, _excluded);

      return (
        render ||
        /*#__PURE__*/ React.createElement(
          Li,
          _extends(
            {
              key: key || id || label,
              style: _objectSpread(
                _objectSpread(
                  {},
                  !isNil(itemHeight) && {
                    height: itemHeight,
                  }
                ),
                itemStyle
              ),
              className: cx(
                _defineProperty({}, itemWithDivider, showDivider && i > 0),
                itemClassName
              ),
              "data-name": "listitem",
            },
            rest
          ),
          /*#__PURE__*/ React.createElement(
            Visual,
            null,
            /*#__PURE__*/ isValidElement(icon)
              ? icon
              : icon &&
                  /*#__PURE__*/ React.createElement(
                    Icon,
                    _extends(
                      {
                        size: 24,
                      },
                      isObject(icon)
                        ? icon
                        : {
                            svg: icon,
                          }
                    )
                  )
          ),
          /*#__PURE__*/ React.createElement(
            Text,
            null,
            /*#__PURE__*/ React.createElement(Primary, null, label),
            subLabel &&
              /*#__PURE__*/ React.createElement(Secondary, null, subLabel)
          ),
          /*#__PURE__*/ React.createElement(
            Action,
            _objectSpread(
              {},
              action && {
                onClick: function onClick(e) {
                  e.stopPropagation();
                  onActionClick();
                },
              }
            ),
            /*#__PURE__*/ isValidElement(action)
              ? action
              : action &&
                  /*#__PURE__*/ React.createElement(
                    Icon,
                    _extends(
                      {
                        size: 24,
                      },
                      isObject(action)
                        ? action
                        : {
                            svg: action,
                          }
                    )
                  )
          )
        )
      );
    })
  );
};

var ItemType = shape({
  id: oneOfType([string, number]),
  icon: oneOfType([string, object, node]),
  action: oneOfType([string, object, node]),
  onActionClick: func,
  label: oneOfType([string, node]),
  subLabel: oneOfType([string, node]),
  onClick: func,
});
List.propTypes = {
  items: arrayOf(ItemType),
  width: string,
  height: string,
  listClassName: string,
  listStyle: object,
  itemClassName: string,
  itemStyle: object,
  itemHeight: string,
  showDivider: bool,
};
export default List;
