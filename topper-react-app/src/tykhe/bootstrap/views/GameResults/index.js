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

import React, { Suspense, lazy, useContext, useCallback, useMemo } from "react";
import { object, array, string, func, bool, number } from "prop-types";
import { cx } from "@emotion/css";
import { connect } from "react-redux";
import { applySpec } from "ramda";
import bowser from "bowser";
import { GAME_RESULT, PLACE_YOUR_BETS } from "../../../constants/es";
import { WinnerList, Jackpot } from "../../../components";
import { useOrientationChange } from "../../..//hooks";
import { useIntl, useAmount } from "../../hooks";
import { resultMessageImport } from "../../imports";
import config from "../../config";
import {
  roundSelector,
  sortedWinnerListSelector,
  dealerNameSelector,
  widgetsSelector,
  tipButtonStyleSelector,
  winnerSelector,
  clientIdSelector,
  isCricketWarSelector,
  showCelebrationAnimationSelector,
  gameResultsConfigSelector,
  winnerListPropsSelector,
  totalWinningsAmountSelector,
} from "../../store/selectors";
import { jackpotWinnerSelector } from "../../store/selectors/jackpot";
import tipsActions from "../../store/actions/tips";
import menuActions from "../../store/actions/menu";
import { BoardToggleContext } from "../../contexts";
import {
  Container,
  mobileContainer,
  fixedContainer,
  mobileJackpotClassName,
  jackpotWinClassName,
  jackpotContainer,
  mobileWinnerListClassName,
} from "./style";
const ResultMessage = /*#__PURE__*/ lazy(
  config.components.ResultMessage || resultMessageImport
);
const isHandheld = bowser.mobile || bowser.tablet;
const ZERO_WIN_AMOUNT = 0;

function GameResults({
  // newline
  round,
  winnerList,
  gameResultsConfig,
  winnerListConfig,
  dealerName,
  toggleTips,
  onTipsClick,
  widgets,
  className,
  tipsStyle,
  isWinner,
  jackpotWinner,
  clientId,
  setMenu,
  shouldCelebrate,
  isCricketWar,
  totalWinningsAmount,
  ...props
}) {
  var _config$props$WinnerL, _config$props$WinnerL2;

  const { toggled } = useContext(BoardToggleContext);
  const {
    resultTitle,
    winLabel,
    tipLabel,
    tipTheDealer,
    jackpotYouWin,
    jackpotUserWins,
    totalWinningsLabel,
  } = useIntl({
    keys: {
      resultTitle: "roulette_ui.round_results_message",
      winLabel: "games_ui.you_win",
      tipLabel: "games_ui.tip",
      tipTheDealer: "general.tip_the_dealer",
      jackpotYouWin: "general.jackpot_you_win",
      jackpotUserWins: "general.jackpot_user_wins",
      totalWinningsLabel: "general.total_winnings",
    },
  });
  const { winAmountDisplay, jackpotWinAmountDisplay } = useAmount({
    values: {
      winAmountDisplay: {
        value: round.winAmount || ZERO_WIN_AMOUNT,
        type: "bet",
      },
      jackpotWinAmountDisplay: {
        value: jackpotWinner.winAmount || ZERO_WIN_AMOUNT,
        type: "bet",
      },
    },
  });
  const { totalWinningsAmountDisplay } = useAmount({
    values: {
      totalWinningsAmountDisplay: {
        value: totalWinningsAmount,
        type: "bet",
      },
    },
  });
  const showResultMessage = round.roundStatus === GAME_RESULT && isWinner;
  let showWinnerList = false; // on PC, winner list can be disabled from the game

  // if (isHandheld || !props.hideWinnerList) {
  //   // don't show winner list when there are no winners, or the game engine
  //   // is not in a correct state
  //   showWinnerList = winnerList.length > 0 && [GAME_RESULT, PLACE_YOUR_BETS].includes(round.roundStatus);
  // }

  const showJackpot = !!jackpotWinner.winAmount;
  const isJackpotWinner = jackpotWinner.ClientId === clientId;
  const jackpotWinningMessage = isJackpotWinner
    ? jackpotYouWin
    : `${jackpotWinner.Nickname} ${jackpotUserWins}`;
  const handleOnTipsClick = useCallback(() => {
    setMenu({
      widget: {
        key: "tips",
        label: tipLabel,
        drawer: true,
      },
      open: false,
    });
  }, [tipLabel, setMenu]);
  const orientation = useOrientationChange(); // eslint-disable-next-line react-hooks/exhaustive-deps

  const isSmallWindow = useMemo(() => window.innerHeight < 620, [orientation]);
  let winnerListHeader;

  if (
    (_config$props$WinnerL = config.props.WinnerList) !== null &&
    _config$props$WinnerL !== void 0 &&
    _config$props$WinnerL.showHeader
  ) {
    winnerListHeader =
      typeof config.props.WinnerList.header === "function"
        ? config.props.WinnerList.header
        : {
            label: totalWinningsLabel,
            amount: totalWinningsAmountDisplay,
            ...config.props.WinnerList.header,
          };
  }

  return /*#__PURE__*/ React.createElement(
    Suspense,
    {
      fallback: null,
    },
    /*#__PURE__*/ React.createElement(
      Container,
      _extends(
        {
          "data-e2e": "game-results",
          topSpaceDesktop: gameResultsConfig.topSpaceDesktop,
          topSpacePortrait: gameResultsConfig.topSpacePortrait,
          className: cx(
            {
              [mobileContainer]: isHandheld,
              [fixedContainer]: toggled || isSmallWindow,
              [jackpotContainer]: showJackpot,
            },
            className
          ),
        },
        props
      ),
      showJackpot &&
        /*#__PURE__*/ React.createElement(Jackpot.Winner, {
          className: cx({
            [mobileJackpotClassName]: isHandheld,
          }),
          isWinner: isJackpotWinner,
          winningMessage: jackpotWinningMessage,
          amountDisplay: jackpotWinAmountDisplay,
        }),
      showResultMessage
        ? /*#__PURE__*/ React.createElement(
            ResultMessage,
            _extends(
              {
                dealerName: dealerName,
                resultTitle: resultTitle,
                isWinner: shouldCelebrate,
                winAmount: {
                  value: winAmountDisplay,
                  label: winLabel,
                  visible: round.winAmount > 0,
                },
                tipLabel: tipLabel,
                tipTheDealer: tipTheDealer,
                tipsEnabled: widgets.tips,
                toggleTips: toggleTips,
                onTipsClick: handleOnTipsClick,
                "data-e2e": "result-message",
                tipsStyle: tipsStyle,
              },
              config.props.ResultMessage,
              {
                className: cx(
                  {
                    [jackpotWinClassName]: showJackpot && isHandheld,
                  },
                  config.props.ResultMessage &&
                    config.props.ResultMessage.className
                ),
              }
            )
          )
        : null,
      showWinnerList
        ? /*#__PURE__*/ React.createElement(
            WinnerList,
            _extends(
              {
                "data-e2e": "result-message-winner-list",
              },
              winnerListConfig,
              {
                style:
                  (_config$props$WinnerL2 = config.props.WinnerList) === null ||
                  _config$props$WinnerL2 === void 0
                    ? void 0
                    : _config$props$WinnerL2.style,
                list: winnerList,
                header: winnerListHeader,
                className: cx({
                  [mobileWinnerListClassName]: isHandheld,
                }),
              }
            )
          )
        : null
    )
  );
}

const { menu } = menuActions;
const { tips } = tipsActions;
const mapDispatchToProps = {
  toggleTips: tips.toggleRequest,
  setMenu: menu.set,
};
const mapStateToProps = applySpec({
  round: roundSelector,
  winnerList: sortedWinnerListSelector,
  gameResultsConfig: gameResultsConfigSelector,
  winnerListConfig: winnerListPropsSelector,
  widgets: widgetsSelector,
  dealerName: dealerNameSelector,
  tipsStyle: tipButtonStyleSelector,
  isWinner: winnerSelector,
  shouldCelebrate: showCelebrationAnimationSelector,
  jackpotWinner: jackpotWinnerSelector,
  clientId: clientIdSelector,
  isCricketWar: isCricketWarSelector,
  totalWinningsAmount: totalWinningsAmountSelector,
});
GameResults.defaultProps = {
  isWinner: true,
  jackpotWinner: {},
  setMenu: () => {},
};
GameResults.propTypes = {
  round: object,
  winnerList: array,
  hideWinnerList: bool,
  dealerName: string,
  toggleTips: func,
  onTipsClick: func,
  widgets: object,
  tipsStyle: object,
  isWinner: bool,
  shouldCelebrate: bool,
  jackpotWinner: object,
  clientId: string,
  setMenu: func,
  isCricketWar: bool,
  gameResultsConfig: object,
  winnerListConfig: object,
  totalWinningsAmount: number,
};
export default connect(mapStateToProps, mapDispatchToProps)(GameResults);
