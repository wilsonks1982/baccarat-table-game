function _extends() {
    _extends = Object.assign || function (target) {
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
  
  function _objectSpread(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? arguments[i] : {};
      var ownKeys = Object.keys(source);
  
      if (typeof Object.getOwnPropertySymbols === 'function') {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
  
      ownKeys.forEach(function (key) {
        _defineProperty(target, key, source[key]);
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
        writable: true
      });
    } else {
      obj[key] = value;
    }
  
    return obj;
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
  
  import React, { forwardRef } from 'react';
  import { cx } from "@emotion/css";
  
  import { func, number, string, bool } from 'prop-types';
  import Bowser from '../Bowser/Bowser';
  import { Container, ContainerWithoutTheme, disabledClassName, customColorClassName } from './style';
  var Icon = forwardRef(function (_ref, ref) {
    var svg = _ref.svg,
        size = _ref.size,
        color = _ref.color,
        style = _ref.style,
        map = _ref.map,
        disabled = _ref.disabled,
        noDefaultStyling = _ref.noDefaultStyling,
        className = _ref.className,
        props = _objectWithoutProperties(_ref, ["svg", "size", "color", "style", "map", "disabled", "noDefaultStyling", "className"]);
  
    var TagName = noDefaultStyling ? ContainerWithoutTheme : Container;
    return React.createElement(Bowser, null, function (_ref2) {
      var _cx;
  
      var isHandheld = _ref2.isHandheld;
      return React.createElement(TagName, _extends({
        style: _objectSpread({}, size && {
          width: size,
          height: size
        }, color && {
          color: color,
          fill: color
        }, style),
        isHandheld: isHandheld,
        innerRef: ref,
        dangerouslySetInnerHTML: {
          __html: map(svg || '')
        },
        className: cx((_cx = {}, _defineProperty(_cx, disabledClassName, disabled), _defineProperty(_cx, customColorClassName, color), _cx), className)
      }, props));
    });
  });
  Icon.propTypes = {
    svg: string.isRequired,
    size: number,
    color: string,
  
    /**
     * projection function for the `svg` prop.
     * you can use this to perform transformations on the `svg` prop
     * e.g.:
     * map={(svg) => svg.replace('**FILL_COLOR**', myFillColor)}
     */
    map: func,
    disabled: bool,
    noDefaultStyling: bool
  };
  Icon.defaultProps = {
    map: function map(x) {
      return x;
    },
    size: 24
  };
  export default Icon;