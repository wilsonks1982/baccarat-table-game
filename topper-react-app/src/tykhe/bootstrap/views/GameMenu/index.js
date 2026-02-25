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

import { Menu } from "../../../components";
import bowser from "bowser";
import { bool, func, number, objectOf, string } from "prop-types";
import {
  applySpec,
  compose,
  identity,
  ifElse,
  keys,
  mapObjIndexed,
  pick,
  pickBy,
  prop,
  reduce,
  values,
} from "ramda";
import React, { useCallback, useMemo } from "react";
import { cx } from "@emotion/css";
import { connect } from "react-redux";
import { useIntl } from "../../hooks";
import chatActions from "../../store/actions/chat";
import menuActions from "../../store/actions/menu";
import tipsActions from "../../store/actions/tips";
import { CASHIER_SOURCE } from "../../store/constants/analytics";
import { ROOM, SUPPORT } from "../../store/constants/chat";
import {
  nameBeforeGreetingSelector,
  operatorLogoSelector,
  unreadSupportMessagesCountSelector,
  userNicknameSelector,
  widgetsSelector,
} from "../../store/selectors";
import { menuOpenSelector } from "../../store/selectors/menu";
import {
  actionNames,
  desktopLinks,
  linksMap,
  localeKeys,
  mobileLinks,
} from "./constants";
import {
  iconWithBadgeClassName,
  isMenuClosedClassName,
  menuSize,
  openMenuClassName,
} from "./style";

const NOOP = () => {};

const desktopMenuStyle = {
  showHeader: true,
  height: "auto",
  style: {
    maxHeight: "100%",
    width: `250px`
  },
};
const isHandheld = bowser.mobile || bowser.tablet;
const pickEnabled = pickBy(identity);
const getLinks = compose(
  reduce((acc, x) => ({ ...acc, [x]: linksMap[x] }), {}),
  keys,
  pickEnabled
);

const mapLinkLabels = (locale) => (value, key) => ({
  ...value,
  label: prop(key, locale),
});

const mapLinkHandlers =
  (props) =>
  ({ onClick, ...value }, key) => ({
    ...value,
    onClick: () => {
      props.onLinkClick(value);
      const action = props[prop(key, actionNames)] || NOOP;
      action();
    },
  });

function GameMenu({
  widgets,
  logo,
  nickname,
  nameBeforeGreeting,
  open,
  toggleMenu,
  setMenu,
  tipsRequest,
  cashierRequest,
  homeRequest,
  responsibleGamingRequest,
  unreadSupportMessagesCount,
  readMessages,
}) {
  console.log(widgets)
  const locales = useIntl({
    keys: localeKeys,
  });
  const onLinkClick = useCallback(
    (nextWidget) => {
      setMenu({
        widget: nextWidget,
        open: false,
      });
    },
    [setMenu]
  );
  const handleToggleMenu = useCallback(() => {
    toggleMenu();
  }, [toggleMenu]);
  const iconClassNames = useMemo(
    () => ({
      liveSupport: unreadSupportMessagesCount
        ? iconWithBadgeClassName
        : undefined,
    }),
    [unreadSupportMessagesCount]
  );
  const mapClassNames = useCallback(
    (value, key) => ({
      ...value,
      icon: {
        ...(typeof value.icon === "string"
          ? {
              svg: value.icon,
            }
          : value.icon),
        className: iconClassNames[key],
      },
    }),
    [iconClassNames]
  );
  const links = useMemo(
    () =>
      compose(
        values,
        mapObjIndexed(mapClassNames),
        mapObjIndexed(
          mapLinkHandlers({
            widgets,
            onLinkClick,
            tipsRequest,
            cashierRequest: () =>
              cashierRequest({
                source: CASHIER_SOURCE.MENU,
              }),
            readSupportMessages: () =>
              readMessages({
                chat: SUPPORT,
              }),
            readRoomMessages: () =>
              readMessages({
                chat: ROOM,
              }),
            homeRequest,
            responsibleGamingRequest,
          })
        ),
        mapObjIndexed(mapLinkLabels(locales)),
        ifElse(() => isHandheld, pick(mobileLinks), pick(desktopLinks))
      )(getLinks(widgets)),
    [
      widgets,
      onLinkClick,
      locales,
      tipsRequest,
      cashierRequest,
      homeRequest,
      responsibleGamingRequest,
      readMessages,
      mapClassNames,
    ]
  );
  return /*#__PURE__*/ React.createElement(
    Menu,
    _extends(
      {
        drawerClassName: cx({
          [menuSize]: isHandheld,
          [isMenuClosedClassName]: !open,
          [openMenuClassName]: isHandheld && open,
        }),
      },
      !isHandheld && desktopMenuStyle,
      {
        open: open,
        links: links,
        nickname: nickname,
        greeting: locales.welcome,
        nameBeforeGreeting: nameBeforeGreeting,
        logo: logo,
        onClose: handleToggleMenu,
        onBackdropClick: handleToggleMenu,
      }
    )
  );
}

GameMenu.propTypes = {
  open: bool,
  widgets: objectOf(bool),
  logo: string,
  nickname: string,
  nameBeforeGreeting: bool,
  setMenu: func,
  toggleMenu: func,
  tipsRequest: func,
  cashierRequest: func,
  homeRequest: func,
  responsibleGamingRequest: func,
  unreadSupportMessagesCount: number,
  readMessages: func,
};
GameMenu.defaultProps = {
  setMenu: NOOP,
  toggleMenu: NOOP,
  open: false,
  readMessages: NOOP,
};
const { cashier, home, menu, responsibleGaming } = menuActions;
const { message } = chatActions;
const { tips } = tipsActions;
export default connect(
  applySpec({
    widgets: widgetsSelector,
    nickname: userNicknameSelector,
    nameBeforeGreeting: nameBeforeGreetingSelector,
    logo: operatorLogoSelector,
    open: menuOpenSelector,
    unreadSupportMessagesCount: unreadSupportMessagesCountSelector,
  }),
  {
    cashierRequest: cashier.request,
    homeRequest: home.request,
    tipsRequest: tips.toggleRequest,
    responsibleGamingRequest: responsibleGaming.request,
    toggleMenu: menu.toggle,
    setMenu: menu.set,
    readMessages: message.read,
  }
)(GameMenu);
