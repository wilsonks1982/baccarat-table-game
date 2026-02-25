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

import React, {
  Suspense,
  lazy,
  useContext,
  useReducer,
  useCallback,
  useMemo,
  useEffect,
  useState,
} from "react";
import { connect } from "react-redux";
import bowser from "bowser";
import { object, string, func, number, oneOfType, bool } from "prop-types";
import { pickBy, compose, values, has, applySpec, once } from "ramda";
import { cx } from "@emotion/css";
import { Header } from "../../../components";
import { useFullscreen } from "../../../hooks/useFullscreen";
import { useIntl, useAmount, useAppState } from "../../hooks";
import theme from "../../theme/theme";
import config from "../../config";
import { BoardToggleContext } from "../../contexts";
import menuActions from "../../store/actions/menu";
import mediaActions from "../../store/actions/media";
import tipsActions from "../../store/actions/tips";
import dialogActions from "../../store/actions/dialog";
import lobbyActions from "../../store/actions/lobby";
import chatActions from "../../store/actions/chat";
import uiActions from "../../store/actions/ui";
import {
  menuOpenSelector,
  menuWidgetSelector,
} from "../../store/selectors/menu";

import {
  localizedTableNameSelector,
  currentLimitsSelector,
  logoUrlSelector,
  widgetsSelector,
  volumeSelector,
  roundIdSelector,
  winAmountSelector,
  userBalanceSelector,
  totalBetSelector,
  isGameStartedSelector,
  tipsSelector,
  gameIdSelector,
  unreadSupportMessagesCountSelector,
} from "../../store/selectors";

import { lobbyOpenSelector } from "../../store/selectors/lobby";

import {
  shouldShowJackpotSelector,
  jackpotTickerPropsSelector,
  jackpotPlacedSelector,
  jackpotSeedSelector,
  jackpotBetValueSelector,
  jackpotIdSelector,
} from "../../store/selectors/jackpot";

import { isHighlightedMyBetsSelector } from "../../store/selectors/ui";
import { localeKeys as gameMenuLocaleKeys } from "../GameMenu/constants";
import {
  LimitsIconClass,
  Rotate,
  mobileMyBetsClassName,
  highlightedMyBetsClassName,
  iconWithBadgeClassName,
} from "./style";

import arrowDownIcon from "../../assets/icons/arrow-down.svg";
import arrowRightIcon from "../../assets/icons/arrow-right.svg";
import soundIcon from "../../assets/icons/sound.svg";
import muteIcon from "../../assets/icons/mute.svg";
import enterFullscreenIcon from "../../assets/icons/fullscreen.svg";
import exitFullscreenIcon from "../../assets/icons/exit-fullscreen.svg";
import chatIcon from "../../assets/icons/chat-desktop.svg";
import supportIcon from "../../assets/icons/support.svg";
import homeIcon from "../../assets/icons/home.svg";
import menuIcon from "../../assets/icons/menu.svg";
import cameraAngleIcon from "../../assets/icons/camera-angle.svg";
import tipsWithTextIcon from "../../assets/icons/tips-with-text.svg";
import myBetsWithTextIcon from "../../assets/icons/my-bets-with-text.svg";
import cameraOnIcon from "../../assets/icons/camera-on.svg";
import cameraOffIcon from "../../assets/icons/camera-off.svg";
import infoIcon from "../../assets/icons/info.svg";

import {
  LOW_BALANCE_DIALOG,
  JACKPOT_INFO_DIALOG,
} from "../../store/constants/dialog";
import { getMinMaxLimits } from "../../util/getMinMaxLimits";
import { TOGGLE_OPEN, SET_FULLSCREEN, SET_VOLUME_ANIMATION } from "./actions";

// import { analyticsActions } from "../../store/actions";
import { headerReducer, INITIAL_STATE } from "./reducer";
import { SUPPORT } from "../../store/constants/chat";
import { HIDE_UI } from "../../store/constants/analytics";
// const { analytics } = analyticsActions;

const LimitsAndPayouts = lazy(
  config.components.Payouts || (() => Promise.resolve({ default: () => null }))
);

const VolumeAdjustment = lazy(() =>
  import("../../components/VolumeAdjustment")
);

const isHandheld = bowser.mobile || bowser.tablet;
const { palette } = theme;
/**
 * Holds the animation state of the fullscreen icon
 */

const getAnimationState = (() => {
  let prevState = false;
  let hasAnimated = false;
  return function getFullscreenIconContainer(isFullscreen) {
    hasAnimated = hasAnimated || prevState !== isFullscreen;
    prevState = isFullscreen;
    return !hasAnimated;
  };
})();

const noCameraOnOffToggle = [
  1, // blackjack
  10, // american_blackjack
  12, // unlimited_blackjack
  15, // casino_holdem
  17, // TeenPatti
  43, // OneDayTeenPatti
  50, // Back & Lay OneDayTeenPatti
  3, // roulette
  7, // automated_roulette
  18, // Roulette Jackpot
  29, // Roulette Portomaso
  31, // American Roulette
  32, // American Auto Roulette
  33, // American Jackpot Roulette
  35, // American OTT Roulette
  48, // RNG Roulette
  54, // Ultimate Roulette
];
const localeKeys = {
  min: "general.min",
  max: "general.max",
  fullscreenTooltip: "games_ui.fullscreen_tip",
  exitFullscreen: "games_ui.fullscreen_exit",
  fullscreen: "lobby_ui.full_screen",
  menuTooltip: "games_ui.menu",
  id: "general.id",
  tipTheDealer: "general.tip_the_dealer",
  lobbyButtonLabel: "roulette_ui.mini_lobby_button",
  jackpotTooltipFallback: "general.jackpot_tooltip",
  jackpotTitle: "general.jackpot_title",
  myBets: "games_ui.my_bets",
  moreGames: "general.more_games",
  ...gameMenuLocaleKeys,
};
const menuItemStyle = {
  color: "#8093c0",
  fontSize: "14px",
  fontFamily: "Roboto",
  textAlign: "center",
};
const desktopHeaderStyle = {
  margin: "10px 0 0 10px",
  width: "auto",
  zIndex: 1,
};
const menuWidget = {
  key: "menu",
};
const spec = applySpec({
  widget: menuWidgetSelector,
  open: menuOpenSelector,
  seedAmount: jackpotSeedSelector,
  contributionAmount: jackpotBetValueSelector,
  jackpotId: jackpotIdSelector,
});

const buildJackpotLocaleKey = (jackpotId) => `general.tooltip_${jackpotId}`;

const GameHeader = ({
  limits,
  widgets,
  tips,
  tipsReset,
  tipsToggleRequest,
  volume,
  roundId,
  winAmount,
  addDialog,
  toggleLobby,
  balance,
  totalBet,
  gameStarted,
  gameId,
  tickerProps,
  jackpotBetPlaced,
  requestHome,
  setVolume,
  tableName,
  unreadSupportMessagesCount,
  readMessages,
  highlightMyBets,
  isHighlightedMyBets,
  ...props
}) => {
  var _config$props,
    _config$props$GameHea,
    _config$props2,
    _config$props2$GameHe;

  const [
    { widget, open, seedAmount, contributionAmount, jackpotId },
    storeDispatch,
  ] = useAppState(spec);
  const activeWidget = open ? widget : menuWidget;
  const { seedAmountDisplay, contributionAmountDisplay } = useAmount({
    values: {
      seedAmountDisplay: {
        value: seedAmount,
        type: "bet",
      },
      contributionAmountDisplay: {
        value: contributionAmount,
        type: "bet",
      },
    },
  });
  const jackpotTooltipLocaleKey = buildJackpotLocaleKey(jackpotId);
  const {
    min,
    max,
    fullscreenTooltip,
    exitFullscreen,
    fullscreen,
    menuTooltip,
    id,
    tipTheDealer,
    liveSupport,
    chat,
    lobbyButtonLabel,
    jackpotTooltip,
    jackpotTitle,
    jackpotTooltipFallback,
    ...locale
  } = useIntl({
    keys: { ...localeKeys, jackpotTooltip: jackpotTooltipLocaleKey },
    variables: {
      seedAmount: seedAmountDisplay,
      contributionAmount: contributionAmountDisplay,
    },
  });
  const jpTooltip =
    jackpotTooltip === jackpotTooltipLocaleKey
      ? jackpotTooltipFallback
      : jackpotTooltip;
  const onWidgetClick = useCallback(
    (nextWidget) => {
      storeDispatch(
        menuActions.menu.set({
          widget: { ...widget, drawer: false },
        })
      );

      if (nextWidget.key !== widget.key || !widget.drawer) {
        setTimeout(
          () => {
            storeDispatch(
              menuActions.menu.set({
                open: false,
                widget: { ...nextWidget, drawer: true },
              })
            );
          },
          widget.key != null ? 270 : 0
        );
      }
    },
    [widget, storeDispatch]
  );
  const onMenuClick = useCallback(() => {
    storeDispatch(
      menuActions.menu.set({
        open: !open,
        widget: { ...widget, drawer: false },
      })
    );
  }, [open, widget, storeDispatch]);
  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen();
  const [{ isOpen, showFullscreenTip, showVolumeAnimation }, dispatch] =
    useReducer(headerReducer, INITIAL_STATE);
  const onLimitsClick = useCallback(() => {
    dispatch({
      type: TOGGLE_OPEN,
    });
  }, []);
  const onMouseEnter = useCallback(() => {
    dispatch({
      type: SET_FULLSCREEN,
      payload: false,
    });
  }, []);
  const onVolumeHover = useCallback(() => {
    dispatch({
      type: SET_VOLUME_ANIMATION,
      payload: false,
    });
  }, []);
  const stopAnimationVolume = useCallback(
    (event) => {
      /* The following code is for having a conditional case which makes sure that onVolumeHover functions gets called.
    The purpose of this condition is to ensure that the blinking volume animation doesn't get hindered before 8 seconds
    */
      if (event.elapsedTime === 8) {
        onVolumeHover();
      }
    },
    [onVolumeHover]
  );
  const { min: minBet, max: maxBet } = getMinMaxLimits({
    gameId,
    limits,
  });
  const { minLimit, maxLimit } = useAmount({
    values: {
      minLimit: {
        value: minBet,
        type: "limit",
        showCurrencyCode: false,
      },
      maxLimit: {
        value: maxBet,
        type: "limit",
        showCurrencyCode: false,
      },
    },
  });
  const limit = useMemo(
    () => ({
      min: `${min} ${minLimit}`,
      max: `${max} ${maxLimit}`,
      icon: {
        svg: arrowDownIcon,
        size: 10,
        style: {
          fill: palette.foreground,
        },
        className: cx(
          {
            [Rotate]: isOpen,
          },
          LimitsIconClass
        ),
      },
    }),
    [isOpen, minLimit, maxLimit, max, min]
  );
  const { toggled, toggle } = useContext(BoardToggleContext);
  const jackpotProps = useMemo(
    () => ({
      tickerProps,
      style: {
        maxWidth: 200,
      },
      withChip: jackpotBetPlaced,
      chipProps: {
        hasLabel: true,
      },
      title: jackpotTitle,
      tooltip: {
        xOffset: 4,
        yOffset: -13,
        style: {
          fontSize: "14px",
          transform: "translateY(0)",
          maxWidth: 400,
        },
        align: "right",
        tooltip: React.createElement("span", {
          dangerouslySetInnerHTML: {
            __html: jpTooltip,
          },
        }),
      },
      icon: {
        onClick: () =>
          addDialog({
            name: JACKPOT_INFO_DIALOG,
          }),
        noDefaultStyling: true,
        svg: infoIcon,
        style: {
          cursor: "pointer",
          position: "absolute",
          top: 0,
          right: 0,
          fill: palette.background,
        },
      },
    }),
    [tickerProps, jackpotBetPlaced, addDialog, jackpotTitle, jpTooltip]
  );
  const headerLimits = useMemo(
    () => ({
      ...limit,
      onClick: onLimitsClick,
      isOpen,
      body: React.createElement(
        Suspense,
        {
          fallback: null,
        },
        React.createElement(LimitsAndPayouts, {
          limits: limits,
        })
      ),
    }),
    [limit, onLimitsClick, isOpen, limits]
  );
  const tipsProps = useMemo(
    () => ({
      svg: tipsWithTextIcon,
      map: (svg) => svg.replace("TIPS", locale.tips),
      size: 48,
      fill: palette.foreground,
      onClick: () => {
        if (balance <= totalBet) {
          addDialog({
            name: LOW_BALANCE_DIALOG,
          });
        } else {
          tipsReset();
          onWidgetClick({
            key: "tips",
            svg: tipsWithTextIcon,
            map: (svg) => svg.replace("TIPS", locale.tips),
            label: locale.tips,
          });
        }
      },
    }),
    [balance, totalBet, addDialog, tipsReset, onWidgetClick, locale.tips]
  );
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  useEffect(() => {
    if (gameStarted) {
      setTimeout(() => {
        setIsTooltipVisible(true);
      }, 5000);
    }
  }, [gameStarted]);
  const menuItems = useMemo(
    () => ({
      volume: {
        svg: volume.muted ? muteIcon : soundIcon,
        label: "Volume",
        "data-e2e": "header_icon_volume",
        tooltip: {
          style: {
            width: 120,
          },
          yOffset: 8,
          tooltip: React.createElement(
            Suspense,
            {
              fallback: null,
            },
            React.createElement(VolumeAdjustment, null)
          ),
        },
        animate: gameStarted && volume.muted && showVolumeAnimation,
        onClick: () => setVolume({ ...volume, muted: !volume.muted }),
        onMouseEnter: onVolumeHover,
        onAnimationEnd: stopAnimationVolume,
      },
      fullscreen: {
        svg: isFullscreen ? exitFullscreenIcon : enterFullscreenIcon,
        label: fullscreen,
        "data-e2e": "header_icon_fullscreen",
        onClick: () => toggleFullscreen(),
        animate: isTooltipVisible && getAnimationState(isFullscreen),
        onMouseEnter,
        onAnimationEnd: once(onMouseEnter),
        tooltip: {
          tooltip: isFullscreen
            ? exitFullscreen
            : showFullscreenTip
            ? fullscreenTooltip
            : fullscreen,
          style: menuItemStyle,
          on: showFullscreenTip && isTooltipVisible ? true : null,
          delay: showFullscreenTip && isTooltipVisible ? 5000 : undefined,
          yOffset: 8,
        },
      },
      home: {
        svg: homeIcon,
        label: locale.home,
        "data-e2e": "header_icon_home",
        onClick: requestHome,
        tooltip: {
          style: menuItemStyle,
          tooltip: locale.home,
          yOffset: 8,
        },
      },
      menu: {
        svg: menuIcon,
        label: "Menu",
        "data-e2e": "header_icon_menu",
        onClick: onMenuClick,
        ...(activeWidget.key !== "menu" && {
          tooltip: {
            style: menuItemStyle,
            tooltip: menuTooltip,
            yOffset: 8,
          },
        }),
        active: activeWidget.drawer && activeWidget.key === "menu",
      },
    }),
    [
      activeWidget,
      onMenuClick,
      isFullscreen,
      onWidgetClick,
      volume,
      gameStarted,
      showVolumeAnimation,
      showFullscreenTip,
      chat,
      exitFullscreen,
      fullscreen,
      fullscreenTooltip,
      liveSupport,
      locale.home,
      menuTooltip,
      onMouseEnter,
      onVolumeHover,
      stopAnimationVolume,
      toggleFullscreen,
      requestHome,
      setVolume,
      unreadSupportMessagesCount,
      readMessages,
    ]
  );
  const icons = useMemo(
    () =>
      compose(
        values,
        pickBy((_, key) => widgets[key] || !has(key, widgets))
      )(menuItems),
    [menuItems, widgets]
  );
  return React.createElement(
    Header,
    _extends(
      {
        limits: headerLimits,
        tableName: tableName,
      },
      props,
      {
        jackpotProps: jackpotProps,
        icons: icons,
        style: desktopHeaderStyle,
        showMiniLobby: widgets.minilobby,
        onLobbyToggle: toggleLobby,
        lobbyButtonLabel: lobbyButtonLabel,
        showTips: widgets.tips,
        tipsProps: tipsProps,
        className: cx(
          (_config$props2 = config.props) === null || _config$props2 === void 0
            ? void 0
            : (_config$props2$GameHe = _config$props2.GameHeader) === null ||
              _config$props2$GameHe === void 0
            ? void 0
            : _config$props2$GameHe.className
        ),
      }
    )
  );
};

const mapStateToProps = applySpec({
  tips: tipsSelector,
  logo: logoUrlSelector,
  tableName: localizedTableNameSelector,
  widgets: widgetsSelector,
  limits: currentLimitsSelector,
  volume: volumeSelector,
  roundId: roundIdSelector,
  winAmount: winAmountSelector,
  balance: userBalanceSelector,
  totalBet: totalBetSelector,
  gameStarted: isGameStartedSelector,
  gameId: gameIdSelector,
  showJackpot: shouldShowJackpotSelector,
  tickerProps: jackpotTickerPropsSelector,
  jackpotBetPlaced: jackpotPlacedSelector,
  unreadSupportMessagesCount: unreadSupportMessagesCountSelector,
  isHighlightedMyBets: isHighlightedMyBetsSelector,
});
const { home } = menuActions;
const { volume } = mediaActions;
const { tips } = tipsActions;
const { dialog } = dialogActions;
const { lobby } = lobbyActions;
const { message } = chatActions;
const { myBets } = uiActions;
const mapDispatchToProps = {
  requestHome: home.request,
  setVolume: volume.set,
  tipsReset: tips.reset,
  tipsToggleRequest: tips.toggleRequest,
  addDialog: dialog.add,
  toggleLobby: lobby.toggle,
  readMessages: message.read,
  highlightMyBets: myBets.highlight,
};
GameHeader.propTypes = {
  activeWidget: object,
  limits: object,
  foreground: string,
  tableName: string,
  widgets: object,
  onMenuClick: func,
  requestHome: func,
  onWidgetClick: func,
  setVolume: func,
  volume: object,
  roundId: oneOfType([number, string]),
  tips: object,
  tipsReset: func,
  tipsToggleRequest: func,
  winAmount: number,
  addDialog: func,
  toggleLobby: func,
  balance: number,
  totalBet: number,
  gameStarted: bool,
  gameId: oneOfType([number, string]),
  showJackpot: bool,
  tickerProps: object,
  jackpotBetPlaced: bool,
  unreadSupportMessagesCount: number,
  readMessages: func,
  highlightMyBets: func,
  isHighlightedMyBets: bool,
};
GameHeader.defaultProps = {
  onMenuClick: () => {},
  requestHome: () => {},
  onWidgetClick: () => {},
  tipsReset: () => {},
  readMessages: () => {},
  roundId: "",
  winAmount: 0,
  gameStarted: false,
  showJackpot: false,
  tickerProps: {},
  jackpotBetPlaced: false,
};
export default connect(mapStateToProps, mapDispatchToProps)(GameHeader);
