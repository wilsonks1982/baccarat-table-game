function _typeof(obj) {
    if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
      _typeof = function _typeof(obj) {
        return typeof obj;
      };
    } else {
      _typeof = function _typeof(obj) {
        return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
      };
    }
  
    return _typeof(obj);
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
  
  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  
  function _defineProperties(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, descriptor.key, descriptor);
    }
  }
  
  function _createClass(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
  }
  
  function _possibleConstructorReturn(self, call) {
    if (call && (_typeof(call) === "object" || typeof call === "function")) {
      return call;
    }
  
    return _assertThisInitialized(self);
  }
  
  function _getPrototypeOf(o) {
    _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) {
      return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _getPrototypeOf(o);
  }
  
  function _assertThisInitialized(self) {
    if (self === void 0) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
  
    return self;
  }
  
  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function");
    }
  
    subClass.prototype = Object.create(superClass && superClass.prototype, {
      constructor: {
        value: subClass,
        writable: true,
        configurable: true
      }
    });
    if (superClass) _setPrototypeOf(subClass, superClass);
  }
  
  function _setPrototypeOf(o, p) {
    _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) {
      o.__proto__ = p;
      return o;
    };
  
    return _setPrototypeOf(o, p);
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
  
  import React, { Component, Fragment, isValidElement } from 'react';
  import { bool, func, node, object, oneOfType, shape, string, arrayOf } from 'prop-types';
  import { isObject } from '../../utils';
  import Button from '../Button/Button';
  import Icon from '../Icon/Icon';
  import { createPortalComponent } from '../Portal/Portal';
  import { 
    Container, 
    Wrapper, 
    StyledDescription, 
    StyledImage, 
    StyledTitle, 
    ButtonsContainer 
} from './style'; 
  
  var Portal = createPortalComponent('dialog-container');
  var buttonType = shape({
    label: string.isRequired,
    background: string.isRequired,
    foreground: string.isRequired,
    handler: func
  });
  
  var Dialog = /*#__PURE__*/function (_Component) {
    _inherits(Dialog, _Component);
  
    function Dialog() {
      var _getPrototypeOf2;
  
      var _this;
  
      _classCallCheck(this, Dialog);
  
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
  
      _this = _possibleConstructorReturn(this, (_getPrototypeOf2 = _getPrototypeOf(Dialog)).call.apply(_getPrototypeOf2, [this].concat(args)));
  
      _defineProperty(_assertThisInitialized(_this), "state", {
        showPortal: _this.props.on
      });
  
      _defineProperty(_assertThisInitialized(_this), "closeDialog", function () {
        return _this.togglePortal(false);
      });
  
      _defineProperty(_assertThisInitialized(_this), "showDialog", function () {
        _this.togglePortal(true);
      });
  
      _defineProperty(_assertThisInitialized(_this), "togglePortal", function (show) {
        var onClose = _this.props.onClose; // on remove call callback prop onClose received from parent component
  
        !show && onClose && onClose();
  
        _this.setState({
          showPortal: show
        });
      });
  
      _defineProperty(_assertThisInitialized(_this), "getClickHandler", function (_ref) {
        var handler = _ref.handler;
        return handler || _this.closeDialog;
      });
  
      _defineProperty(_assertThisInitialized(_this), "renderButtons", function () {
        var buttonList = _this.props.buttonList;
        return buttonList.map(function (button, index) {
          var label = button.label,
              buttonProps = _objectWithoutProperties(button, ["label"]);
  
          return React.createElement(Button, _extends({
            key: "".concat(label, "_").concat(index),
            onClick: _this.getClickHandler(button)
          }, buttonProps), label);
        });
      });
  
      _defineProperty(_assertThisInitialized(_this), "renderDialog", function () {
        var _assertThisInitialize = _assertThisInitialized(_this),
            props = _assertThisInitialize.props,
            renderButtons = _assertThisInitialize.renderButtons;
  
        return React.createElement(Wrapper, null, !props.icon && React.createElement(StyledImage, null, isValidElement(props.icon) ? props.icon : props.icon && React.createElement(Icon, _extends({
          size: 24
        }, isObject(props.icon) ? props.icon : {
          svg: props.icon
        }))), !!props.title && React.createElement(StyledTitle, null, props.title), !!props.description && React.createElement(StyledDescription, null, props.description), !!props.buttonList && React.createElement(ButtonsContainer, null, renderButtons()));
      });
  
      return _this;
    }
  
    _createClass(Dialog, [{
      key: "componentWillReceiveProps",
      value: function componentWillReceiveProps(nextProps) {
        this.togglePortal(nextProps.on);
      }
    }, {
      key: "render",
      value: function render() {
        var _this$props = this.props,
            children = _this$props.children,
            style = _this$props.style,
            className = _this$props.className,
            renderDialog = this.renderDialog,
            showDialog = this.showDialog,
            closeDialog = this.closeDialog;
        return React.createElement(Fragment, null, this.state.showPortal && React.createElement(Portal, null, React.createElement(Container, {
          "data-name": "dialog-container",
          style: _objectSpread({}, style),
          className: className
        }, children ? React.createElement(Fragment, null, typeof children === 'function' ? children({
          showDialog: showDialog,
          closeDialog: closeDialog
        }) : children) : React.createElement(Fragment, null, renderDialog()))));
      }
    }]);
  
    return Dialog;
  }(Component);
  
  _defineProperty(Dialog, "propTypes", {
    on: bool.isRequired,
    style: object,
    icon: oneOfType([string, object, node]),
    title: string,
    description: string,
    buttonList: arrayOf(buttonType),
    onClose: func
  });
  
  _defineProperty(Dialog, "defaultProps", {
    buttonList: []
  });
  
  Dialog.Wrapper = Wrapper;
  Dialog.Image = StyledImage;
  Dialog.Title = StyledTitle;
  Dialog.Description = StyledDescription;
  Dialog.Buttons = ButtonsContainer;
  Dialog.Button = Button;
  export default Dialog;