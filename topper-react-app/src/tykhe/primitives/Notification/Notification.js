function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

import React, { Component, Fragment } from 'react';
import { bool, func, object, oneOf, string, number } from 'prop-types';
import { cx } from '@emotion/css';
import bowser from 'bowser';
import { createPortalComponent } from '../Portal/Portal';
import { StyledDescription, Container, LEAVE_TIME, notificationMobileClassName } from './style'; // We create a specific container (div#dialog-container) for all the dialog prompts.

var Portal = createPortalComponent('notification-container');

var getPositionMap = function getPositionMap() {
  return {
    top: {
      top: '0',
      left: '50%',
      transform: 'translateX(-50%)'
    },
    center: {
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)'
    },
    bottom: {
      bottom: '0',
      left: '50%',
      transform: 'translateX(-50%)'
    }
  };
};

var DEFAULT_DISPLAY_TIME = 3000;
var DEFAULT_DISPLAY = false;
var isHandheld = !!(bowser.mobile || bowser.tablet);
/**
 * Notification render-prop component.
 *
 * Usage:
 * <Notification
     style={}
     on={true}
     message={'Video not available'}
     align={'bottom'}
     delay={6000}
     onClose={handleClose}
   >
     {(props) => (
        // Use render prop if you want a specific layout
     )}
 * </Notification>
 *
 */

var Notification = /*#__PURE__*/function (_Component) {
  _inherits(Notification, _Component);

  var _super = _createSuper(Notification);

  function Notification(_props) {
    var _this;

    _classCallCheck(this, Notification);

    _this = _super.call(this, _props);

    _defineProperty(_assertThisInitialized(_this), "updatePosition", function (align) {
      var posStyle = getPositionMap();
      _this.position = _objectSpread({}, posStyle[align]);
    });

    _defineProperty(_assertThisInitialized(_this), "closeNotification", function (props) {
      var _ref = props || _this.props,
          propsDelay = _ref.delay;

      _this.hideTimeout = setTimeout(function () {
        _this.setState({
          style: {
            opacity: 0
          }
        });
      }, propsDelay); // close the portal and remove the tooltip, but only after the specified time has passed.

      _this.closeTimeout = setTimeout(function () {
        _this.togglePortal(false);
      }, propsDelay + LEAVE_TIME * 1.5);
    });

    _defineProperty(_assertThisInitialized(_this), "showNotification", function () {
      _this.updatePosition();

      _this.togglePortal(true);
    });

    _defineProperty(_assertThisInitialized(_this), "togglePortal", function (show) {
      var onClose = _this.props.onClose; // on remove call callback prop onClose received from parent component

      !show && onClose && onClose();

      _this.setState({
        showPortal: show,
        style: {}
      });
    });

    _defineProperty(_assertThisInitialized(_this), "clearTimeouts", function () {
      clearTimeout(_this.closeTimeout);
      clearTimeout(_this.hideTimeout);
    });

    _defineProperty(_assertThisInitialized(_this), "renderNotification", function () {
      var _assertThisInitialize = _assertThisInitialized(_this),
          _assertThisInitialize2 = _assertThisInitialize.props,
          style = _assertThisInitialize2.style,
          className = _assertThisInitialize2.className,
          message = _assertThisInitialize2.message,
          stateStyle = _assertThisInitialize.state.style,
          position = _assertThisInitialize.position;

      return /*#__PURE__*/React.createElement(Container, {
        className: cx(_defineProperty({}, notificationMobileClassName, isHandheld), className),
        style: _objectSpread(_objectSpread(_objectSpread({}, position), style), stateStyle)
      }, !!message && /*#__PURE__*/React.createElement(StyledDescription, null, message));
    });

    _this.state = {
      showPortal: _props.on
    };
    return _this;
  }

  _createClass(Notification, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this.updatePosition(this.props.align);
      this.state.showPortal && this.closeNotification();
    } // eslint-disable-next-line camelcase

  }, {
    key: "UNSAFE_componentWillReceiveProps",
    value: function UNSAFE_componentWillReceiveProps(nextProps) {
      this.clearTimeouts();
      this.togglePortal(nextProps.on);
      this.updatePosition(nextProps.align);
      nextProps.on && this.closeNotification(nextProps);
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      this.clearTimeouts();
    }
  }, {
    key: "render",
    value: function render() {
      var children = this.props.children,
          renderNotification = this.renderNotification,
          showNotification = this.showNotification,
          closeNotification = this.closeNotification;
      return this.state.showPortal && /*#__PURE__*/React.createElement(Portal, null, children ? typeof children === 'function' ? children({
        showNotification: showNotification,
        closeNotification: closeNotification
      }) : children : /*#__PURE__*/React.createElement(React.Fragment, null, renderNotification()));
    }
  }]);

  return Notification;
}(Component);

Notification.propTypes = {
  on: bool,
  align: oneOf(['top', 'center', 'bottom']),
  style: object,
  message: string,
  // eslint-disable-next-line react/no-unused-prop-types
  delay: number,
  onClose: func
};
Notification.defaultProps = {
  align: 'top',
  delay: DEFAULT_DISPLAY_TIME,
  on: DEFAULT_DISPLAY
};
export default Notification;