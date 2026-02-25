import React, { Fragment, useRef, useState, useCallback } from 'react';
import { string, shape, bool, func } from 'prop-types';
import { cx } from '@emotion/css';
import bowser from 'bowser';

import PreloaderLogo1 from '../../../tykhe/bootstrap/assets/images/customerAssets/ezugi_new.png'
import PreloaderLogo2 from '../../../tykhe/bootstrap/assets/images/customerAssets/cadillac.jpg'
import PreloaderLogo3 from '../../../tykhe/bootstrap/assets/images/customerAssets/cadillac1.jpg'
import PreloaderBg1 from '../../../tykhe/bootstrap/assets/images/customerAssets/op_background_indian-bg_abd.jpg'
import PreloaderBg2 from '../../../tykhe/bootstrap/assets/images/customerAssets/background.jpg'
import PreloaderBg3 from '../../../tykhe/bootstrap/assets/images/customerAssets/cadillac.jpg'

import { Spinner } from '../index';
import { usePreloadImage } from '../../hooks';

import {
  Header,
  Footer,
  Container,
  Image,
  Logo,
  PoweredBy,
  GameName,
  MobileAnimationWrapper,
  PulseButton,
  Message,
  mobileClassName,
  offState
} from './style';

import { THEME as theme } from '../../constants/es/theme';
var palette = theme.palette;

var isHandheld = bowser.mobile || bowser.tablet;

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

function Preloader(props) {
  var _cx;

  var image = props.image,
    logo = props.logo,
    className = props.className,
    background = props.background,
    gameName = props.gameName,
    poweredBy = props.poweredBy,
    _props$textColor = props.textColor,
    textColor = _props$textColor === void 0 ? '#dbdbdb' : _props$textColor,
    on = props.on,
    playLabel = props.playLabel,
    onPlay = props.onPlay,
    onStart = props.onStart;

  const [show, setShow] = useState(true);
  var preloaderHeader = useRef();

  var handleOnPlay = useCallback(function () {
    setShow(false);
    onPlay();
    preloaderHeader.current.addEventListener('transitionend', function onPreloaderHide() {
      onStart();
      this.removeEventListener('transitionend', onPreloaderHide);
    });
  }, [onPlay, onStart]);


  var preloadBackground = usePreloadImage({ src: image });
  var preloadLogo = usePreloadImage({src: logo});
  var preloadPoweredByLogo = usePreloadImage({src: poweredBy && poweredBy.logo});


  return React.createElement(Container, {
      className: cx({
        [offState]: isHandheld ? !show && !on : !on, 
        [mobileClassName]: isHandheld}),                  
      "data-e2e": "preloader",
      style: {color: textColor}
      }, 
    React.createElement(Header, {innerRef: preloaderHeader, style: {background: background}}, 
      React.createElement(Image, {style: _objectSpread({backgroundColor: palette.primary}, preloadBackground.loaded && {backgroundImage: "url(".concat(image, ")")})}), 
      preloadLogo.loaded && React.createElement(Fragment, null, 
        React.createElement(Logo, {style: {backgroundImage: "url(".concat(logo, ")")}}), 
        React.createElement(GameName, null, gameName)
      ), 
      isHandheld && React.createElement(MobileAnimationWrapper, null, on 
      ? React.createElement(Spinner, {color: textColor}) 
      : React.createElement(Fragment, null, 
          React.createElement(PulseButton, {onClick: handleOnPlay}), 
          React.createElement(Message, null, playLabel)
        )
      ), 
      !!poweredBy && preloadPoweredByLogo.loaded && React.createElement(PoweredBy, null, 
        poweredBy.label, 
        React.createElement("img", {alt: "tykhe logo",src: poweredBy.logo})
      )
    ), 
    !isHandheld && React.createElement(Footer, {style: {background: background,backgroundColor: palette.primary}}, 
      on && React.createElement(Spinner, {color: textColor}))
  );
}

Preloader.propTypes = {
  image: string,
  background: string,
  logo: string,
  gameName: string,
  poweredBy: shape({
    label: string,
    logo: string
  }),
  className: string,
  textColor: string,
  on: bool,
  onPlay: func,
  playLabel: string,
  onStart: func
};
Preloader.defaultProps = {
  onPlay: function onPlay() { },
  onStart: function onStart() { },
  poweredBy: {}
};
export default Preloader;