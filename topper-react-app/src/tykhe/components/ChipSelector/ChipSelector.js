var _extends = Object.assign || function (target) {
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
  
  var _createClass = function () {
    function defineProperties(target, props) {
      for (var i = 0; i < props.length; i++) {
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
      }
    }
  
    return function (Constructor, protoProps, staticProps) {
      if (protoProps) defineProperties(Constructor.prototype, protoProps);
      if (staticProps) defineProperties(Constructor, staticProps);
      return Constructor;
    };
  }();
  
  function _objectWithoutProperties(obj, keys) {
    var target = {};
  
    for (var i in obj) {
      if (keys.indexOf(i) >= 0) continue;
      if (!Object.prototype.hasOwnProperty.call(obj, i)) continue;
      target[i] = obj[i];
    }
  
    return target;
  }
  
  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  
  function _possibleConstructorReturn(self, call) {
    if (!self) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
  
    return call && (typeof call === "object" || typeof call === "function") ? call : self;
  }
  
  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
    }
  
    subClass.prototype = Object.create(superClass && superClass.prototype, {
      constructor: {
        value: subClass,
        enumerable: false,
        writable: true,
        configurable: true
      }
    });
    if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
  }
  /* eslint-disable no-bitwise */
  
  
  import React, { createRef, Fragment } from 'react';
  import { Chip, Gesture } from '../../primitives';
  import { array, func, object, string, oneOf, bool } from 'prop-types';
  import { isNil } from 'ramda';
  import { DefaultViewContainer, RadialViewContainer, ChipContainer, RadialBackground } from './style';
  import { getRadialPositions, RADIAL_OFFSET, DEFAULT_CHIP_SIZE, DEFAULT_RADIUS_SIZE } from './util';
  
  var ChipSelector = function (_React$Component) {
    _inherits(ChipSelector, _React$Component);
  
    function ChipSelector() {
      var _ref;
  
      var _temp, _this, _ret;
  
      _classCallCheck(this, ChipSelector);
  
      for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
  
      return _ret = (_temp = (_this = _possibleConstructorReturn(this, (_ref = ChipSelector.__proto__ || Object.getPrototypeOf(ChipSelector)).call.apply(_ref, [this].concat(args))), _this), _this.isControlled = false, _this.selectedChipRef = createRef(), _this.radialRef = createRef(), _this.state = {
        chip: _this.props.defaultSelected,
        open: _this.props.open
      }, _this.onClick = function (chip) {
        if (_this.preventAction || chip.disabled) {
          return;
        }
  
        if (_this.selectedChipRef.current && _this.props.view === 'radial') {
          _this.onTransitionStart();
  
          _this.triggerReflow(_this.selectedChipRef.current);
        }
  
        if (_this.isControlled) {
          _this.handleOnChange(chip, !_this.props.open);
        } else {
          _this.setState(function (prevState) {
            return {
              chip: chip,
              open: !prevState.open
            };
          }, function () {
            return _this.handleOnChange(chip, _this.state.open);
          });
        }
      }, _this.onTransitionEnd = function () {
        _this.preventAction = false;
      }, _this.onTransitionStart = function () {
        _this.preventAction = true;
      }, _this.triggerReflow = function (el) {
        if (!el) {
          return;
        }
  
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = '';
      }, _this.handleOnChange = function (chip, open) {
        _this.props.onChange(chip, open);
      }, _this.handleOnGesture = function (gesture) {
        if (gesture === 'swipeDown') {
          if (_this.isControlled) {
            _this.props.onToggle(false);
          } else {
            _this.setState(function () {
              return {
                open: false
              };
            });
          }
        }
      }, _this.handleOnToggle = function () {
        _this.props.onToggle(!_this.props.open);
      }, _this.renderChips = function (_ref2) {
        var chips = _ref2.chips,
            selectedChip = _ref2.selectedChip,
            _ref2$positions = _ref2.positions,
            positions = _ref2$positions === undefined ? {} : _ref2$positions,
            _ref2$radius = _ref2.radius,
            radius = _ref2$radius === undefined ? DEFAULT_RADIUS_SIZE : _ref2$radius;
        var afterSelected = false;
        var length = chips.length;
        var half = Math.floor(length / 2);
        return chips.map(function (chip, i) {
          var view = _this.props.view;
          var isSelected = selectedChip && selectedChip.value === chip.value;
          afterSelected = afterSelected || isSelected;
          var open = _this.isControlled ? _this.props.open : _this.state.open;
          var selected = view === 'default' ? isSelected : open && isSelected;
          var chipSize = chips[0].size || DEFAULT_CHIP_SIZE;
          var yOffset = ((isSelected ? length - 1 : i + ~afterSelected + 1) - half) / 1.5;
          var xOffset = yOffset;
          return React.createElement(ChipContainer, _extends({
            key: chip.value,
            style: open ? positions[i] : {
              right: radius - chipSize / 2 + xOffset,
              bottom: RADIAL_OFFSET + yOffset
            },
            onClick: function onClick() {
              return _this.onClick(!open && view === 'radial' ? selectedChip : chip);
            },
            isSelected: isSelected,
            view: view
          }, isSelected && {
            innerRef: _this.selectedChipRef
          }), React.createElement(Chip, _extends({}, chip, {
            size: chipSize,
            selected: selected
          })));
        });
      }, _this.renderDefaultDisplay = function (_ref3) {
        var chips = _ref3.chips,
            selectedChip = _ref3.selectedChip,
            rest = _objectWithoutProperties(_ref3, ['chips', 'selectedChip']);
  
        return React.createElement(DefaultViewContainer, rest, _this.renderChips({
          chips: chips,
          selectedChip: selectedChip
        }));
      }, _this.renderRadialDisplay = function (_ref4) {
        var chips = _ref4.chips,
            selectedChip = _ref4.selectedChip,
            rest = _objectWithoutProperties(_ref4, ['chips', 'selectedChip']);
  
        var radius = (chips[0].size || DEFAULT_CHIP_SIZE) * 3;
        var positions = getRadialPositions(chips, selectedChip, radius);
        var open = _this.isControlled ? _this.props.open : _this.state.open;
        return React.createElement(Fragment, null, React.createElement(Gesture, {
          onGesture: _this.handleOnGesture
        }, React.createElement(RadialBackground, {
          open: open,
          onClick: _this.handleOnToggle
        }), React.createElement(RadialViewContainer, _extends({}, rest, {
          innerRef: _this.radialRef,
          radius: radius,
          open: open
        }), _this.renderChips({
          chips: chips,
          selectedChip: selectedChip,
          positions: positions,
          radius: radius
        }))));
      }, _temp), _possibleConstructorReturn(_this, _ret);
    }
  
    _createClass(ChipSelector, [{
      key: 'componentDidMount',
      value: function componentDidMount() {
        var _props = this.props,
            selected = _props.selected,
            defaultSelected = _props.defaultSelected,
            open = _props.open;
  
        if (this.props.view === 'radial') {
          this.radialRef.current.addEventListener('transitionend', this.onTransitionEnd);
        }
  
        if (!isNil(selected) || !isNil(open)) {
          this.isControlled = true;
        } else {
          this.setState({
            chip: defaultSelected
          });
        }
      } // Trigger a reflow in order to reset the chips scaling animation
  
    }, {
      key: 'render',
      value: function render() {
        var _props2 = this.props,
            view = _props2.view,
            selected = _props2.selected,
            rest = _objectWithoutProperties(_props2, ['view', 'selected']);
  
        var selectedChip = selected || this.state.chip;
        return view === 'default' ? this.renderDefaultDisplay(_extends({
          selectedChip: selectedChip
        }, rest)) : this.renderRadialDisplay(_extends({
          selectedChip: selectedChip
        }, rest));
      }
    }], [{
      key: 'getDerivedStateFromProps',
      value: function getDerivedStateFromProps(nextProps) {
        if (!isNil(nextProps.selected) && !isNil(nextProps.open)) {
          return {
            chip: nextProps.selected,
            open: nextProps.open
          };
        }
  
        return null;
      }
    }]);
  
    return ChipSelector;
  }(React.Component);
  
  ChipSelector.propTypes = {
    open: bool,
    style: object,
    className: string,
    chips: array.isRequired,
    selected: object,
    onChange: func,
    onToggle: func,
    defaultSelected: object,
    view: oneOf(['default', 'radial'])
  };
  ChipSelector.defaultProps = {
    onChange: function onChange() {},
    onToggle: function onToggle() {},
    view: 'default'
  };
  export default ChipSelector;