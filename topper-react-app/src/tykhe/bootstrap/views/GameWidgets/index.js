function _extends() {
  _extends =
    Object.assign ||
    function (target) {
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

import React, { Suspense, lazy, useCallback } from "react";
import { object, bool } from "prop-types";
import { cx } from "@emotion/css";
import bowser from "bowser";
import { applySpec } from "ramda";
import { Drawer, Icon, Scrollable } from "../../../primitives";
import { useAppState } from "../../hooks";
import { showGameInfoVersionSelector } from "../../store/selectors";
import GameVersion from "../../components/GameVersion";
import config from "../../config";
import back from "../../assets/icons/arrow-right.svg";
import close from "../../assets/icons/close.svg";
import menuActions from "../../store/actions/menu";
import {
  DrawerContainer,
  mobileDrawerContainer,
  Header,
  Label,
  Body,
  Container,
  desktopDrawerClassName,
  desktopBodyClassName,
  chatHeaderClassName,
  chatDrawerClassName,
  tipsClassName,
  myBetsPanelMobileClassName,
} from "./style";
import { menuWidgetSelector } from "../../store/selectors/menu";
const ICON_SIZE = 22;

// const Payouts = /*#__PURE__*/lazy(config.components.Payouts || (() => import('./widgets/Payouts')));
const Settings = /*#__PURE__*/ lazy(
  config.components.Settings || (() => import("./widgets/Settings"))
);
// const Tips = /*#__PURE__*/lazy(config.components.Tips || (() => import('./widgets/Tips')));
// const Statistics = /*#__PURE__*/lazy(config.components.Statistics || (() => import('./widgets/Statistics')));
const GameInfo = /*#__PURE__*/ lazy(
  config.components.GameInfo || (() => import("./widgets/GameInfo"))
);
const PlayerHistory = /*#__PURE__*/ lazy(
  config.components.PlayerHistory || (() => import("./widgets/PlayerHistory"))
);
// const Chat = /*#__PURE__*/lazy(config.components.Chat || (() => import('./widgets/Chat/RoomChat')));
// const LiveSupport = /*#__PURE__*/lazy(config.components.LiveSupport || (() => import('./widgets/Chat/SupportChat')));
// const MyBets = /*#__PURE__*/lazy(config.components.MyBets || (() => import('./widgets/MyBets')));

const isHandheld = bowser.mobile || bowser.tablet;
const widgetComponentsMap = {
  // payouts: {
  //   component: Payouts
  // },
  settings: {
    component: Settings,
  },
  // tips: {
  //   component: Tips,
  //   headerClassName: tipsClassName,
  //   desktopStyles: {
  //     className: chatDrawerClassName
  //   },
  //   icon: '',
  //   label: '',
  //   svg: '',
  //   width: 400,
  //   height: 180
  // },
  // stats: {
  //   component: Statistics
  // },
  gameInfo: {
    component: GameInfo,
  },
  playerHistory: {
    component: PlayerHistory,
  },
  // chat: {
  //   component: Chat,
  //   mobileStyles: {
  //     panelStyle: {
  //       background: 'transparent'
  //     },
  //     headerClassName: chatHeaderClassName
  //   },
  //   desktopStyles: {
  //     className: chatDrawerClassName
  //   },
  //   width: 250
  // },
  // liveSupport: {
  //   component: LiveSupport,
  //   mobileStyles: {
  //     panelStyle: {
  //       background: 'transparent'
  //     },
  //     headerClassName: chatHeaderClassName
  //   },
  //   desktopStyles: {
  //     className: chatDrawerClassName
  //   },
  //   width: 250
  // },
  // myBets: {
  //   component: MyBets,
  //   mobileStyles: {
  //     panelClassName: myBetsPanelMobileClassName,
  //     leftIcon: {
  //       svg: ''
  //     }
  //   }
  // }
};
const spec = applySpec({
  widget: menuWidgetSelector,
  showGameInfo: showGameInfoVersionSelector,
});

const GameDrawer = (props) => {
  const [
    {
      widget: { key, drawer, ...widget },
      showGameInfo,
    },
    dispatch,
  ] = useAppState(spec);
  const widgetCache = widgetComponentsMap[key] || {};
  const {
    component: Widget,
    mobileStyles = {},
    desktopStyles = {},
    headerClassName,
    label = widget.label,
    icon = widget.icon,
    svg = widget.svg,
    width,
    height,
  } = widgetCache;
  const { gameBoardHeight } = config;
  const { className, openDrawerClassName, ...drawerProps } = config.props.Drawer
    ? config.props.Drawer
    : {};
  const style = {
    height: isHandheld ? "100%" : `${100 - gameBoardHeight}%`,
  };
  const open = !!(key && drawer);
  const onLeftIconClick = useCallback(
    () =>
      dispatch(
        menuActions.menu.set({
          widget: {},
          open: true,
        })
      ),
    [dispatch]
  );
  const onRightIconClick = useCallback(() => {
    dispatch(
      menuActions.menu.set({
        widget: { ...widget, key, drawer: false },
      })
    );
  }, [widget, dispatch, key]);
  return /*#__PURE__*/ React.createElement(
    DrawerContainer,
    {
      className: cx({
        [mobileDrawerContainer]: isHandheld,
      }),
      style: style,
    },
    /*#__PURE__*/ React.createElement(
      Drawer,
      _extends(
        {
          "data-e2e": "game-widgets-drawer",
          open: open,
          align: "right",
          title: label,
          icon: icon,
          leftIcon: back,
          onLeftIconClick: onLeftIconClick,
          rightIcon: close,
          onRightIconClick: onRightIconClick,
        },
        props,
        !isHandheld
          ? {
              width: width || 450,
              height:
                height ||
                (["chat", "liveSupport", "settings"].includes(key)
                  ? "50%"
                  : "80%"),
              showBackdrop: false,
              showHeader: false,
              roundCorners: "10px",
              ...desktopStyles,
              className: cx(
                {
                  [desktopDrawerClassName]: open,
                  [openDrawerClassName]: open,
                },
                desktopStyles.className
              ),
            }
          : {
              ...mobileStyles,
              className: cx(
                className,
                {
                  [openDrawerClassName]: open,
                },
                mobileStyles.className
              ),
            },
        drawerProps
      ),
      /*#__PURE__*/ React.createElement(
        Container,
        null,
        !isHandheld &&
          /*#__PURE__*/ React.createElement(
            Header,
            {
              "data-e2e": "game-widgets-drawer-desktop-header",
              className: headerClassName,
            },
            /*#__PURE__*/ React.createElement(
              Label,
              null,
              !!svg &&
                /*#__PURE__*/ React.createElement(Icon, {
                  svg: svg,
                  size: ICON_SIZE,
                }),
              !!icon &&
                /*#__PURE__*/ React.createElement(Icon, {
                  svg: icon,
                  size: ICON_SIZE,
                }),
              !!label && /*#__PURE__*/ React.createElement("span", null, label)
            ),
            /*#__PURE__*/ React.createElement(Icon, {
              svg: close,
              size: ICON_SIZE,
              onClick: onRightIconClick,
            })
          ),
        /*#__PURE__*/ React.createElement(
          Body,
          {
            className: cx({
              [desktopBodyClassName]: !isHandheld,
            }),
            "data-e2e": "game-widgets-drawer-body",
          },
          /*#__PURE__*/ React.createElement(
            Scrollable,
            {
              "aria-hidden": true,
              style: {
                visibility: open ? "visible" : "hidden",
              },
            },
            Widget &&
              /*#__PURE__*/ React.createElement(
                Suspense,
                {
                  fallback: null,
                },
                /*#__PURE__*/ React.createElement(Widget, {
                  isDrawerOpen: open,
                })
              ),
            key === "gameInfo" && showGameInfo
              ? /*#__PURE__*/ React.createElement(GameVersion, null)
              : null
          )
        )
      )
    )
  );
};

GameDrawer.propTypes = {
  widget: object,
  style: object,
  showGameInfo: bool,
};
export default GameDrawer;
