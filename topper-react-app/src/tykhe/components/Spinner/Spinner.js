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
  
  import React, { createRef } from 'react';
  import { string, number, object } from 'prop-types';
  import { rotateClassName, Wrapper } from './style';
  export var easeInOutQuad = function easeInOutQuad(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  };
  
  var Spinner = function (_React$Component) {
    _inherits(Spinner, _React$Component);
  
    function Spinner() {
      _classCallCheck(this, Spinner); // is currently running
  
  
      var _this = _possibleConstructorReturn(this, (Spinner.__proto__ || Object.getPrototypeOf(Spinner)).call(this));
  
      _this.animationInterval = function () {
        // if stopped running, don't continue the loop
        if (!_this.running) return;
  
        if (!_this.ctx) {// canvas not ready, continue the loop but don't render yet
        } else {
          _this.ctx.clearRect(0, 0, _this.props.size, _this.props.size);
  
          _this.ctx.lineWidth = Math.floor(_this.props.size * 0.075);
          _this.ctx.strokeStyle = _this.props.color;
          _this.ctx.fillStyle = _this.props.color;
          _this.ctx.globalAlpha = 0.5;
  
          _this.drawCircle(Math.min(Math.max(_this.currentPercCirc1, 0), 100));
  
          _this.drawCircle(Math.min(Math.max(_this.currentPercCirc2 - _this.secondCircDelay + 5, 0), 100));
  
          _this.ctx.globalAlpha = 1;
  
          _this.drawBall(Math.min(Math.max(_this.currentPercCirc1, 0), 100));
  
          _this.currentPercCirc1 += _this.interval;
          if (_this.currentPercCirc1 > _this.endPerc + _this.secondCircDelay) _this.currentPercCirc1 = 0;
          _this.currentPercCirc2 += _this.interval;
          if (_this.currentPercCirc2 > _this.endPerc + _this.secondCircDelay) _this.currentPercCirc2 = 0;
        }
  
        requestAnimationFrame(_this.animationInterval);
      };
  
      _this.running = false; // canvas from ref
  
      _this.canvas = createRef();
      _this.ctx = null; // calculations values
  
      _this.startRadius = Math.PI * -0.5;
      _this.endRadius = Math.PI * 2;
      _this.endPerc = 100;
      _this.interval = 1.5;
      _this.secondCircDelay = 20;
      _this.currentPercCirc1 = 0;
      _this.currentPercCirc2 = 0;
      return _this;
    }
  
    _createClass(Spinner, [{
      key: 'componentDidMount',
      value: function componentDidMount() {
        this.run();
      }
    }, {
      key: 'componentWillUnmount',
      value: function componentWillUnmount() {
        this.running = false;
      }
    }, {
      key: 'run',
      value: function run() {
        if (this.running) return;
        this.ctx = this.canvas.current.getContext('2d');
        this.running = true;
        this.animationInterval();
      }
    }, {
      key: 'drawBall',
      value: function drawBall(perce) {
        this.ctx.beginPath();
        var anglePercent = easeInOutQuad(perce, 0, 1, this.endPerc);
        var angle = Math.PI * 1 + anglePercent * this.endRadius;
        var x = -Math.sin(angle) * this.props.size / 2.5;
        var y = Math.cos(angle) * this.props.size / 2.5;
        this.ctx.arc(this.props.size / 2 + x, this.props.size / 2 + y, this.props.size / 15, 0, Math.PI * 2, false);
        this.ctx.fill();
        this.ctx.closePath();
      }
    }, {
      key: 'drawCircle',
      value: function drawCircle(perce) {
        this.ctx.beginPath(); // set rotating starting position
  
        var p = Math.max(0, perce - this.endPerc / 2);
        var startPercent = easeInOutQuad(p / 2, 0, 2, this.endPerc - this.endPerc / 2);
        var start = this.startRadius + startPercent * this.endRadius;
        var endPercent = easeInOutQuad(perce, 0, 1, this.endPerc);
        var end = this.startRadius + endPercent * this.endRadius; // arc(x, y, radius, startAngle, endAngle, anticlockwise)
  
        this.ctx.arc(this.props.size / 2, this.props.size / 2, this.props.size / 2.5, start, end, false);
        this.ctx.stroke();
        this.ctx.closePath();
      }
    }, {
      key: 'render',
      value: function render() {
        var _props = this.props,
            size = _props.size,
            style = _props.style,
            color = _props.color,
            className = _props.className;
        /* eslint-disable max-len */
  
        return React.createElement(Wrapper, {
          style: _extends({
            width: size,
            height: size
          }, style),
          className: className
        }, React.createElement('canvas', {
          ref: this.canvas,
          width: size,
          height: size
        }), React.createElement('svg', {
          className: rotateClassName,
          style: {
            top: size / 2 - size / 6,
            left: size / 2 - size / 6,
            position: 'absolute'
          },
          fill: color,
          width: size / 3,
          height: size / 3,
          viewBox: '0 0 20 20'
        }, React.createElement('path', {
          d: 'M11.2,12.4L11,17.7c0.2,0.2,0.4,0.6,0.4,0.9c0,0.7-0.6,1.4-1.4,1.4c-0.7,0-1.4-0.6-1.4-1.4\nc0-0.4,0.1-0.7,0.4-0.9l-0.2-5.3c-0.5-0.3-0.9-0.7-1.2-1.2L2.3,11c-0.2,0.2-0.6,0.4-0.9,0.4C0.6,11.4,0,10.7,0,10\nc0-0.7,0.6-1.4,1.4-1.4C1.7,8.6,2,8.8,2.3,9l5.3-0.2c0.3-0.5,0.7-0.9,1.2-1.2L9,2.3C8.8,2,8.6,1.7,8.6,1.4C8.6,0.6,9.3,0,10,0\nc0.7,0,1.4,0.6,1.4,1.4c0,0.4-0.1,0.7-0.4,0.9l0.2,5.3c0.5,0.3,0.9,0.7,1.2,1.2L17.7,9c0.2-0.2,0.6-0.4,0.9-0.4\nc0.7,0,1.4,0.6,1.4,1.4c0,0.7-0.6,1.4-1.4,1.4c-0.4,0-0.7-0.1-0.9-0.4l-5.3,0.2C12.1,11.7,11.7,12.1,11.2,12.4z M10,11.4\nc0.7,0,1.4-0.6,1.4-1.4c0-0.7-0.6-1.4-1.4-1.4c-0.7,0-1.4,0.6-1.4,1.4C8.6,10.7,9.3,11.4,10,11.4z'
        })));
      }
      /* eslint-enable max-len */
  
    }]);
  
    return Spinner;
  }(React.Component);
  
  Spinner.propTypes = {
    color: string,
    size: number,
    style: object,
    className: string
  };
  Spinner.defaultProps = {
    color: '#FFF',
    size: 90
  };
  export default Spinner;