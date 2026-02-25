import React, { Suspense, lazy } from "react";
import homeIcon from "../../assets/icons/home.svg";
import chatIcon from "../../assets/icons/chat-mobile.svg";
import cashierIcon from "../../assets/icons/cashier.svg";
import tipsIcon from "../../assets/icons/tips.svg";
import payoutsIcon from "../../assets/icons/payouts.svg";
import historyIcon from "../../assets/icons/history.svg";
import settingsIcon from "../../assets/icons/settings.svg";
import infoIcon from "../../assets/icons/info.svg";
import supportIcon from "../../assets/icons/support.svg";
import statisticsIcon from "../../assets/icons/statistics.svg";
import languagesIcon from "../../assets/icons/language.svg";
import circleIcon from "../../assets/icons/circle.svg";
const LanguageSelector = /*#__PURE__*/ lazy(() =>
  import("../../components/LanguageSelector")
);
export const linksMap = {
  home: {
    key: "home",
    "data-e2e": "menu_link_home",
    icon: homeIcon,
    onClick: () => {},
  },
  chat: {
    key: "chat",
    "data-e2e": "menu_link_chat",
    icon: {
      svg: chatIcon,
    },
    drawer: true,
  },
  cashier: {
    key: "cashier",
    "data-e2e": "menu_link_cashier",
    icon: {
      svg: cashierIcon,
    },
    onClick: () => {},
  },
  tips: {
    key: "tips",
    "data-e2e": "menu_link_tips",
    icon: tipsIcon,
    onClick: () => {},
  },
  stats: {
    key: "stats",
    "data-e2e": "menu_link_stats",
    icon: statisticsIcon,
    onClick: () => {},
    drawer: true,
  },
  payouts: {
    key: "payouts",
    "data-e2e": "menu_link_payouts",
    icon: payoutsIcon,
    onClick: () => {},
    drawer: true,
  },
  playerHistory: {
    key: "playerHistory",
    "data-e2e": "menu_link_player_history",
    icon: historyIcon,
    onClick: () => {},
    drawer: true,
  },
  settings: {
    key: "settings",
    "data-e2e": "menu_link_settings",
    icon: settingsIcon,
    onClick: () => {},
    drawer: true,
  },
  gameInfo: {
    key: "gameInfo",
    "data-e2e": "menu_link_game_info",
    icon: infoIcon,
    onClick: () => {},
    drawer: true,
  },
  liveSupport: {
    key: "liveSupport",
    "data-e2e": "menu_link_live_support",
    icon: supportIcon,
    onClick: () => {},
    drawer: true,
  },
  languages: {
    key: "languages",
    icon: languagesIcon,
    onClick: () => {},
    drawer: false,
    render: /*#__PURE__*/ React.createElement(
      Suspense,
      {
        fallback: null,
        key: "languageSelectorWrapper",
      },
      /*#__PURE__*/ React.createElement(LanguageSelector, {
        key: "languageSelector",
        "data-e2e": "menu_link_languages",
      })
    ),
  },
  responsibleGaming: {
    key: "responsibleGaming",
    "data-e2e": "menu_link_responsible_gaming",
    icon: circleIcon,
    onClick: () => {},
    drawer: false,
  },
};
export const localeKeys = {
  welcome: "general.welcome",
  home: "general.home",
  chat: "games_ui.chat",
  cashier: "general.cashier",
  stats: "general.statistics",
  tips: "games_ui.tips",
  payouts: "games_ui.limits_and_payouts",
  playerHistory: "general.player_history",
  settings: "games_ui.settings",
  gameInfo: "general.game_info",
  liveSupport: "games_ui.live_support",
  responsibleGaming: "games_ui.responsible_gaming",
};
export const actionNames = {
  cashier: "cashierRequest",
  home: "homeRequest",
  tips: "tipsRequest",
  responsibleGaming: "responsibleGamingRequest",
  liveSupport: "readSupportMessages",
  chat: "readRoomMessages",
};
export const desktopLinks = [
  "cashier",
  "playerHistory",
  "settings",
  "gameInfo",
  "languages",
]; // eslint-disable-next-line

export const mobileLinks = [
  "home",
  "cashier",
  "chat",
  "tips",
  "stats",
  "payouts",
  "playerHistory",
  "settings",
  "gameInfo",
  "liveSupport",
  "languages",
  "responsibleGaming",
];
