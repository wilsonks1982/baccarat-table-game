import React, { Fragment, useRef, useState, useCallback } from 'react';
import { string, shape, bool, func } from 'prop-types';
import { cx } from '@emotion/css';
import bowser from 'bowser';
import { Spinner } from "../../../components";
import { usePreloadImage } from "../../../hooks";
import { theme } from "../../theme";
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
  offState,
} from "./style";
const { palette } = theme;
const isHandheld = bowser.mobile || bowser.tablet;

function Preloader(props) {
  const {
    image,
    logo,
    className,
    background,
    gameName,
    poweredBy,
    textColor = "#dbdbdb",
    on,
    playLabel,
    onPlay,
    onStart,
  } = props;
  const [show, setShow] = useState(true);
  const preloaderHeader = useRef();
  const handleOnPlay = useCallback(() => {
    setShow(false);
    onPlay();
    preloaderHeader.current.addEventListener(
      "transitionend",
      function onPreloaderHide() {
        onStart(); // TODO: consider using the `once` option for the event listener instead

        preloaderHeader.current.removeEventListener(
          "transitionend",
          onPreloaderHide
        );
      }
    );
  }, [onPlay, onStart]);
  const preloadBackground = usePreloadImage({
    src: image,
  });
  const preloadLogo = usePreloadImage({
    src: logo,
  });
  const preloadPoweredByLogo = usePreloadImage({
    src: poweredBy && poweredBy.logo,
  });


  return /*#__PURE__*/ React.createElement(
    Container,
    {
      className: cx(
        {
          [offState]: isHandheld ? !show && !on : !on,
          [mobileClassName]: isHandheld,
        },
        className
      ),
      "data-e2e": "preloader",
      style: {
        color: textColor,
      },
    },
    /*#__PURE__*/ React.createElement(
      Header,
      {
        innerRef: preloaderHeader,
        style: {
          background,
        },
      },
      /*#__PURE__*/ React.createElement(Image, {
        style: {
          backgroundColor: palette.primary,
          ...(preloadBackground.loaded && {
            backgroundImage: `url(${image})`,
          }),
        },
      }),
      preloadLogo.loaded &&
        /*#__PURE__*/ React.createElement(
          React.Fragment,
          null,
          /*#__PURE__*/ React.createElement(Logo, {
            style: {
              backgroundImage: `url(${logo})`,
            },
          }),
          /*#__PURE__*/ React.createElement(GameName, null, gameName)
        ),
      isHandheld &&
        /*#__PURE__*/ React.createElement(
          MobileAnimationWrapper,
          null,
          on
            ? /*#__PURE__*/ React.createElement(Spinner, {
                color: textColor,
              })
            : /*#__PURE__*/ React.createElement(
                React.Fragment,
                null,
                /*#__PURE__*/ React.createElement(PulseButton, {
                  onClick: handleOnPlay,
                  color: textColor,
                }),
                /*#__PURE__*/ React.createElement(Message, null, playLabel)
              )
        ),
      !!poweredBy &&
        preloadPoweredByLogo.loaded &&
        /*#__PURE__*/ React.createElement(
          PoweredBy,
          null,
          poweredBy.label,
          /*#__PURE__*/ React.createElement("img", {
            alt: "ezugi logo",
            src: poweredBy.logo,
          })
        )
    ),
    !isHandheld &&
      /*#__PURE__*/ React.createElement(
        Footer,
        {
          style: {
            background,
            backgroundColor: palette.primary,
          },
        },
        on &&
          /*#__PURE__*/ React.createElement(Spinner, {
            color: textColor,
          })
      )
  );
}

Preloader.propTypes = {
  image: string,
  background: string,
  logo: string,
  gameName: string,
  poweredBy: shape({
    label: string,
    logo: string,
  }),
  className: string,
  textColor: string,
  on: bool,
  onPlay: func,
  playLabel: string,
  onStart: func,
};
Preloader.defaultProps = {
  onPlay: () => {},
  onStart: () => {},
  poweredBy: {},
};
export default Preloader;
