function _toConsumableArray(arr) {
    return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread();
  }
  
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance");
  }
  
  function _iterableToArray(iter) {
    if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter);
  }
  
  function _arrayWithoutHoles(arr) {
    if (Array.isArray(arr)) {
      for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) {
        arr2[i] = arr[i];
      }
  
      return arr2;
    }
  }
  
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
  
  import React from 'react';
  import PropTypes from 'prop-types';
  export var GESTURES = {
    swipeUp: 'swipeUp',
    swipeDown: 'swipeDown',
    swipeLeft: 'swipeLeft',
    swipeRight: 'swipeRight',
    tap: 'tap'
  };
  /**
   * <Gesture /> provides a way to detect swiping gestures and calls back a component to update
   * on the required gesture emitted
   */
  
  var Gesture = /*#__PURE__*/function (_React$PureComponent) {
    _inherits(Gesture, _React$PureComponent);
  
    function Gesture() {
      var _getPrototypeOf2;
  
      var _this;
  
      _classCallCheck(this, Gesture);
  
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
  
      _this = _possibleConstructorReturn(this, (_getPrototypeOf2 = _getPrototypeOf(Gesture)).call.apply(_getPrototypeOf2, [this].concat(args)));
  
      _defineProperty(_assertThisInitialized(_this), "touchStartX", 0);
  
      _defineProperty(_assertThisInitialized(_this), "touchStartY", 0);
  
      _defineProperty(_assertThisInitialized(_this), "touchEndX", 0);
  
      _defineProperty(_assertThisInitialized(_this), "touchEndY", 0);
  
      _defineProperty(_assertThisInitialized(_this), "handleTouchEnd", function (event) {
        _this.touchEndX = event.changedTouches[0].screenX;
        _this.touchEndY = event.changedTouches[0].screenY;
        var absX = Math.abs(_this.touchEndX - _this.touchStartX);
        var absY = Math.abs(_this.touchEndY - _this.touchStartY);
        var possibleGestures = {
          swipeLeft: _this.touchEndX < _this.touchStartX && absX,
          swipeRight: _this.touchEndX > _this.touchStartX && absX,
          swipeUp: _this.touchEndY < _this.touchStartY && absY,
          swipeDown: _this.touchEndY > _this.touchStartY && absY,
          tap: _this.touchEndY === _this.touchStartY && _this.touchEndX === _this.touchStartY
        };
        var _this$props = _this.props,
            gesture = _this$props.gesture,
            onGesture = _this$props.onGesture;
        var currentGesture = Object.keys(possibleGestures).reduce(function (a, b) {
          return possibleGestures[a] > possibleGestures[b] ? a : b;
        });
  
        if (gesture === currentGesture || gesture === 'any') {
          onGesture(event, currentGesture);
        }
      });
  
      _defineProperty(_assertThisInitialized(_this), "handleTouchStart", function (event) {
        event.stopPropagation();
        _this.touchStartX = event.changedTouches[0].screenX;
        _this.touchStartY = event.changedTouches[0].screenY;
      });
  
      _defineProperty(_assertThisInitialized(_this), "handleTouchMove", function (e) {
        e.preventDefault();
      });
  
      return _this;
    }
  
    _createClass(Gesture, [{
      key: "componentDidMount",
      value: function componentDidMount() {
        var _this$props2 = this.props,
            element = _this$props2.element,
            preventTouchMove = _this$props2.preventTouchMove;
        element.addEventListener('touchstart', this.handleTouchStart);
        element.addEventListener('touchend', this.handleTouchEnd);
  
        if (preventTouchMove) {
          element.addEventListener('touchmove', this.handleTouchMove, {
            passive: false
          });
        }
      }
    }, {
      key: "componentWillUnmount",
      value: function componentWillUnmount() {
        var _this$props3 = this.props,
            element = _this$props3.element,
            preventTouchMove = _this$props3.preventTouchMove;
        element.removeEventListener('touchstart', this.handleTouchStart);
        element.removeEventListener('touchend', this.handleTouchEnd);
  
        if (preventTouchMove) {
          element.removeEventListener('touchmove', this.handleTouchMove);
        }
      }
    }, {
      key: "render",
      value: function render() {
        return this.props.children || null;
      }
    }]);
  
    return Gesture;
  }(React.PureComponent);
  
  Gesture.propTypes = {
    // Element to watch gestures on
    element: PropTypes.oneOfType([PropTypes.instanceOf(Element), PropTypes.instanceOf(Document)]),
    // Used to callback only for the gesture we want
    gesture: PropTypes.oneOf([].concat(_toConsumableArray(Object.values(GESTURES)), ['any'])),
    // Callback after performing a gesture
    onGesture: PropTypes.func.isRequired,
    // Needed if we want to have user interaction with these swipe gestures
    preventTouchMove: PropTypes.bool
  };
  Gesture.defaultProps = {
    // Default to the document
    element: document,
    // Default to calling the callback on any gesture
    gesture: 'any',
    // Default to false in order to allow scrolling
    preventTouchMove: false
  };
  export default Gesture;