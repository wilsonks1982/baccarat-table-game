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

function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }

/* eslint-disable no-unused-expressions, no-mixed-operators */
import React, { createRef, isValidElement, Component, Fragment } from 'react';
import { bool, node, number, object, func, oneOfType, oneOf } from 'prop-types';
import { createPortalComponent } from '../Portal/Portal';
import { LEAVE_TIME, Container } from './style';
/**
 * internal helper function.
 * determines what to render according to the type of the tooltip prop
 */

var getTooltipElement = function getTooltipElement(tooltip) {
  // this variable will serve as a reference to the tooltip when the tooltip is a component
  // because we can only render elements with capitalized names
  var Element;

  switch (true) {
    case typeof tooltip === 'function':
      // functional or class component
      Element = tooltip;
      return /*#__PURE__*/React.createElement(Element, null);

    case _typeof(tooltip) === 'object' && /*#__PURE__*/isValidElement(tooltip):
    default:
      // string or element(s)
      return tooltip;
  }
}; // Provides variables and translate rules for positioning the tooltip according to the `align` prop


var getPositionMap = function getPositionMap(_ref) {
  var left = _ref.left,
      right = _ref.right,
      top = _ref.top,
      width = _ref.width,
      height = _ref.height;
  return {
    top: {
      y: top,
      x: left + width / 2,
      transform: {
        translate: {
          x: '-50%',
          y: '-100%'
        }
      }
    },
    bottom: {
      y: height + top,
      x: left + width / 2,
      transform: {
        translate: {
          x: '-50%',
          y: 0
        }
      }
    },
    left: {
      y: top + height / 2,
      x: left,
      transform: {
        translate: {
          x: '-100%',
          y: '-50%'
        }
      }
    },
    right: {
      y: top + height / 2,
      x: right,
      transform: {
        translate: {
          x: 0,
          y: '-50%'
        }
      }
    }
  };
}; // We create a specific container (div#tooltip-container) for all the tooltips.


var Portal = createPortalComponent('tooltip-container');
/**
 * Tooltip render-prop component.
 * Provides the needed state and callbacks for adding a `tooltip` functionality to any element.
 *
 * It takes 3 arguments: `onMouseEnter`, `onMouseLeave` and `targetRef`:
 * - `onMouseEnter` and `onMouseLeave` are the `mouseenter` and `mouseleave` handlers;
 * - `targetRef` is a React ref and should be applied to the element we want to the tooltip position to be relative to.
 *
 * `mouseenter` on the trigger element will render the tooltip. it will also cancel any ongoing timeout to remove the tooltip.
 *
 * On `mouseleave` will start a timeout for the amount specified through the `delay` prop
 * and when finished, the tooltip will be removed from the DOM.
 * This will add a `closeTimeout` property on the class instance, which can be used to prevent the removal of the tooltip.
 *
 * If the tooltip is hovered before the delay, this will clear the timeout and will not remove it.
 * `mouseleave` on the tooltip element will, in turn, start the timeout to remove the tooltip.
 *
 *
 *
 * Usage:
 * <Tooltip>
 *  {
 *    ({ onMouseEnter, onMouseLeave, targetRef }) =>
 *      <div
 *        ref={targetRef}
 *        onMouseEnter={onMouseEnter}
 *        onMouseLeave={onMouseLeave}
 *      >
 *        Hover me for tooltip!
 *      </div>
 *  }
 * </Tooltip>
 *
 * @extends Component
 */

var Tooltip = /*#__PURE__*/function (_Component) {
  _inherits(Tooltip, _Component);

  var _super = _createSuper(Tooltip);

  function Tooltip(props) {
    var _this;

    _classCallCheck(this, Tooltip);

    _this = _super.call(this, props);

    _defineProperty(_assertThisInitialized(_this), "targetRef", /*#__PURE__*/createRef());

    _defineProperty(_assertThisInitialized(_this), "tooltipRef", /*#__PURE__*/createRef());

    _defineProperty(_assertThisInitialized(_this), "onMouseEnter", function () {
      // because the tooltip removal is async and may be delayed,
      // if this is not the first mouseenter, we may have a timeout started which will remove the portal and tooltip.
      // so we need to prevent it.
      _this.clearTimeout(); // calculate the tooltip position


      _this.updatePosition(); // render the tooltip inside a portal


      _this.togglePortal(true);
    });

    _defineProperty(_assertThisInitialized(_this), "onMouseLeave", function () {
      _this.closePortal();
    });

    _defineProperty(_assertThisInitialized(_this), "onPortalEnter", function () {
      // because we are not hovering the trigger element any more,
      // the tooltip is surely scheduled for removal so we need to prevent that
      _this.clearTimeout();
    });

    _defineProperty(_assertThisInitialized(_this), "onPortalLeave", function () {
      _this.closePortal();
    });

    _defineProperty(_assertThisInitialized(_this), "togglePortal", function (on) {
      return _this.setState({
        showPortal: on,
        style: {}
      });
    });

    _defineProperty(_assertThisInitialized(_this), "clearTimeout", function () {
      clearTimeout(_this.defaultOnTimeout);
      clearTimeout(_this.closeTimeout);
      clearTimeout(_this.hideTimeout);

      _this.setState({
        style: {}
      });
    });

    _defineProperty(_assertThisInitialized(_this), "closePortal", function () {
      var _assertThisInitialize = _assertThisInitialized(_this),
          delay = _assertThisInitialize.state.delay,
          propsDelay = _assertThisInitialize.props.delay;

      _this.hideTimeout = setTimeout(function () {
        _this.setState({
          style: {
            opacity: 0
          }
        });
      }, propsDelay); // close the portal and remove the tooltip, but only after the specified time has passed.

      _this.closeTimeout = setTimeout(function () {
        _this.togglePortal(false);
      }, delay);
    });

    _defineProperty(_assertThisInitialized(_this), "updatePosition", function () {
      var target = _this.targetRef.current;
      if (!target) return; // the position of the tooltip is determined by a set of `top`, `left` and `transform` rules.
      // their values are calculated according to the `xOffset`, `yOffset` and `align` props.

      var _this$props = _this.props,
          xOffset = _this$props.xOffset,
          yOffset = _this$props.yOffset,
          align = _this$props.align;
      var rect = target.getBoundingClientRect();
      var posMap = getPositionMap(rect);
      var offsetY = posMap[align].y + yOffset;
      var offsetX = posMap[align].x + xOffset;
      var translate = posMap[align].transform.translate;
      _this.position = {
        top: "".concat(offsetY, "px"),
        left: "".concat(offsetX, "px"),
        transform: "translate(".concat(translate.x, ", ").concat(translate.y, ")")
      };
      var tooltip = _this.tooltipRef.current;
      if (!tooltip) return;

      var _tooltip$getBoundingC = tooltip.getBoundingClientRect(),
          x = _tooltip$getBoundingC.x,
          width = _tooltip$getBoundingC.width;

      if (x < 0) {
        tooltip.style.removeProperty('right');
        tooltip.style.setProperty('left', 0);
        tooltip.style.setProperty('transform', "translate(0, ".concat(translate.y, ")"));
      } else if (x + width > window.innerWidth) {
        tooltip.style.removeProperty('left');
        tooltip.style.setProperty('right', 0);
        tooltip.style.setProperty('transform', "translate(0, ".concat(translate.y, ")"));
      }
    });

    _this.state = {
      showPortal: props.defaultOn
    };
    return _this;
  }

  _createClass(Tooltip, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;

      var _this$props2 = this.props,
          defaultOn = _this$props2.defaultOn,
          defaultDelay = _this$props2.defaultDelay;
      var isDefaultOnProvided = defaultOn != null;
      var isDefaultDelayProvided = defaultDelay != null;

      if (isDefaultOnProvided && defaultOn) {
        this.defaultOnTimeout = setTimeout(function () {
          _this2.onMouseEnter();

          isDefaultDelayProvided && setTimeout(function () {
            _this2.onMouseLeave();
          }, defaultDelay);
        }, 500);
      }
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps) {
      this.updatePosition();

      if (prevProps.on && !this.props.on && this.state.showPortal) {
        this.closePortal();
      }
    }
    /**
     * mouseenter handler.
     * is exposed through the render prop and must be applied to the element that is intended to show the tooltip
     */

  }, {
    key: "render",
    value: function render() {
      var _this$props3 = this.props,
          children = _this$props3.children,
          tooltip = _this$props3.tooltip,
          style = _this$props3.style,
          stateStyle = this.state.style,
          onMouseEnter = this.onMouseEnter,
          onMouseLeave = this.onMouseLeave,
          targetRef = this.targetRef;
      return /*#__PURE__*/React.createElement(React.Fragment, null, children({
        onMouseEnter: onMouseEnter,
        onMouseLeave: onMouseLeave,
        targetRef: targetRef
      }), this.state.showPortal && this.props.tooltip != null && /*#__PURE__*/React.createElement(Portal, {
        onMouseEnter: this.onPortalEnter,
        onMouseLeave: this.onPortalLeave
      }, /*#__PURE__*/React.createElement(Container, {
        innerRef: this.tooltipRef,
        style: _objectSpread(_objectSpread(_objectSpread({}, this.position), style), stateStyle)
      }, getTooltipElement(tooltip))));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function getDerivedStateFromProps(_ref2) {
      var delay = _ref2.delay,
          on = _ref2.on;
      return _objectSpread({
        delay: delay + LEAVE_TIME * 1.5
      }, typeof on !== 'undefined' && {
        showPortal: on
      });
    }
  }]);

  return Tooltip;
}(Component);

Tooltip.propTypes = {
  /**
     * as this is a render-prop component, children will be required and a function
     */
  children: func.isRequired,

  /**
     * tooltip content.
     * can be a string, element or even a component
     */
  tooltip: oneOfType([func, node]),

  /**
     * amount by which to offset the tooltip's vertical position.
     * can be both a positive and a negative value and translates to pixels
     */
  xOffset: number,

  /**
     * amount by which to offset the tooltip's horizontal position.
     * can be both a positive and a negative value and translates to pixels
     */
  yOffset: number,

  /**
     * determines the position of the tooltip, relative to the tooltip trigger element
     */
  align: oneOf(['top', 'left', 'bottom', 'right']),

  /**
     * add a delay, in ms, before the tooltip is hidden.
     */
  delay: number,

  /**
     * style object
     */
  style: object,

  /**
     * control prop for setting the visibility state of the tooltip
     */
  on: bool,

  /**
     * sets an initial value for the visibility state of the tooltip
     * @type {Object}
     */
  defaultOn: bool,

  /**
     * default delay time before hiding the tooltip if `defaultOn` was provided as `true`.
     * if no value provided, the tooltip will remain visible until a normal mouseenter/mouseleave.
     */
  defaultDelay: number
};
Tooltip.defaultProps = {
  xOffset: 0,
  yOffset: 0,
  align: 'bottom',
  delay: 0,
  style: {}
};
export default Tooltip;