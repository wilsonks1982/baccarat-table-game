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
  import { createPortal } from 'react-dom'; // This module exports a default component which will create a portal and attach it to a
  // div with an id of `portal-root`.
  //
  // There is also a factory function exported createPortalComponent) which will provide the possibility
  // to create a new element to attach the portal to.
  // This becomes useful when you want to render portal(s) in different container(s) which will be
  // created at runtime, so you don't have to change your template file.
  
  /**
   * takes the container as a first argument and if that exists, it will attach the portal to it
   */
  
  var withPortal = function withPortal(elm) {
    return elm && forwardRef(function (_ref, ref) {
      var children = _ref.children,
          props = _objectWithoutProperties(_ref, ["children"]);
  
      return createPortal(React.createElement("div", _extends({
        ref: ref
      }, props), children), elm);
    });
  };
  /**
   * exported factory function for creating portal components inside explicit containers
   */
  
  
  export var createPortalComponent = function createPortalComponent(id) {
    // check if the container is already attached to the DOM
    // and if not, create and attach it
    var portalRoot = document.getElementById(id);
  
    if (!portalRoot) {
      portalRoot = document.createElement('div');
      portalRoot.id = id;
      document.body.appendChild(portalRoot);
    } // return the new Portal component
  
  
    return withPortal(portalRoot);
  };
  /**
   * default Portal component, with a predefined container.
   * this will still create and attach the container if it doesn't exist.
   */
  
  export default withPortal(document.getElementById('portal-root'));