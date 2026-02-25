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

/* eslint-disable react/prop-types, no-shadow */
import React, {
  Fragment,
  Suspense,
  lazy,
  useState,
  useEffect,
  useMemo,
} from "react";
import { cx } from "@emotion/css";
import { connect } from "react-redux";
import { Button } from "../../../primitives";
import bowser from "bowser";
import { compose, applySpec, not, isEmpty, length, lt } from "ramda";
import { useIntl } from "../../hooks";
import { theme } from "../../theme";
import config from "../../config";
import rebetIcon from "../../assets/icons/rebet.svg";
import doubleIcon from "../../assets/icons/2x.svg";
import undoIcon from "../../assets/icons/undo.svg";
import clearIcon from "../../assets/icons/clear.svg";
import {
  userBalanceSelector,
  totalBetSelector,
  canPlaceBetsSelector,
  uiSelector,
} from "../../store/selectors";
import {
  currentBetsSelector,
  lastBetsSelector,
  betsHistorySelector,
} from "../../store/selectors/bet";
import betActions from "../../store/actions/bet";
import {
  MOBILE_HEIGHT,
  Container,
  ChipSelectorContainer,
  verticalChipSelectorContainer,
  mobileContainer,
  verticalContainer,
  hiddenContainer,
  verticallyHiddenContainer,
  denseButton,
  rebetClassName,
  doubleClassName,
  undoClassName,
  clearClassName,
  mobileChipSelector,
  expandedMobileChipSelector,
  verticalToolbarChipSelector,
  offsetVerticalChipSelector,
} from "./style";
const ChipSelector = /*#__PURE__*/ lazy(
  config.components.ChipSelector || (() => import("../ChipSelector"))
);
const isHandheld = bowser.mobile || bowser.tablet;
const { toolbar } = theme;

function BetToolbar({
  canPlaceBets,
  uiState,
  vertical,
  balance,
  totalBet,
  hasBets,
  hasHistory,
  lastBets,
  rebet,
  double,
  historyPop,
  clearBets,
  className,
  children,
  ...props
}) {
  var _uiState$betToolbar3, _uiState$betToolbar4;

  const [open, toggleChipSelector] = useState(false);
  useEffect(() => {
    if (!canPlaceBets) toggleChipSelector(false);
  }, [canPlaceBets]);
  const { rebetLabel, doubleLabel, undoLabel, clearLabel } = useIntl({
    keys: {
      rebetLabel: "games_ui.rebet",
      doubleLabel: "games_ui.double",
      undoLabel: "games_ui.undo_bet",
      clearLabel: "games_ui.clear_bets",
    },
  });
  const isUsable = useMemo(
    () => {
      var _uiState$betToolbar, _uiState$betToolbar2;

      return (
        !(
          uiState !== null &&
          uiState !== void 0 &&
          (_uiState$betToolbar = uiState.betToolbar) !== null &&
          _uiState$betToolbar !== void 0 &&
          _uiState$betToolbar.hidden
        ) &&
        !(
          uiState !== null &&
          uiState !== void 0 &&
          (_uiState$betToolbar2 = uiState.betToolbar) !== null &&
          _uiState$betToolbar2 !== void 0 &&
          _uiState$betToolbar2.disabled
        )
      );
    }, // eslint-disable-next-line react-hooks/exhaustive-deps
    [uiState === null || uiState === void 0 ? void 0 : uiState.betToolbar]
  );
  return /*#__PURE__*/ React.createElement(
    React.Fragment,
    null,
    /*#__PURE__*/ React.createElement(
      Container,
      _extends(
        {
          "data-e2e": "bet-toolbar",
          className: cx(
            {
              [mobileContainer]: isHandheld,
              [verticalContainer]: vertical,
              [hiddenContainer]:
                isHandheld &&
                (!canPlaceBets ||
                  (uiState === null || uiState === void 0
                    ? void 0
                    : (_uiState$betToolbar3 = uiState.betToolbar) === null ||
                      _uiState$betToolbar3 === void 0
                    ? void 0
                    : _uiState$betToolbar3.hidden)),
              [verticallyHiddenContainer]:
                vertical &&
                (!canPlaceBets ||
                  (uiState === null || uiState === void 0
                    ? void 0
                    : (_uiState$betToolbar4 = uiState.betToolbar) === null ||
                      _uiState$betToolbar4 === void 0
                    ? void 0
                    : _uiState$betToolbar4.hidden)),
            },
            className
          ),
        },
        props
      ),
      hasBets
        ? /*#__PURE__*/ React.createElement(Button, {
            uppercase: true,
            label: doubleLabel,
            icon: doubleIcon,
            background: toolbar.double,
            onClick: () => isUsable && double(),
            disabled:
              !isUsable || !canPlaceBets || !hasBets || totalBet * 2 > balance,
            className: cx(doubleClassName),
            "data-e2e": "bet-toolbar-double",
            "data-disabled": !hasBets || totalBet * 2 > balance,
          })
        : /*#__PURE__*/ React.createElement(Button, {
            uppercase: true,
            icon: rebetIcon,
            label: rebetLabel,
            background: toolbar.rebet,
            onClick: () => isUsable && rebet(),
            disabled:
              !isUsable ||
              !canPlaceBets ||
              isEmpty(lastBets) ||
              lastBets.totalBet > balance,
            className: cx(rebetClassName),
            "data-e2e": "bet-toolbar-rebet",
            "data-disabled": !lastBets || lastBets.totalBet > balance,
          }),
      isHandheld
        ? /*#__PURE__*/ React.createElement(
            ChipSelectorContainer,
            {
              className: cx({
                [verticalChipSelectorContainer]: vertical,
              }),
            },
            /*#__PURE__*/ React.createElement(
              Suspense,
              {
                fallback: null,
              },
              /*#__PURE__*/ React.createElement(ChipSelector, {
                className: cx(mobileChipSelector, {
                  [expandedMobileChipSelector]: open,
                  [verticalToolbarChipSelector]: vertical,
                  [offsetVerticalChipSelector]: vertical && open,
                }),
                onChange: (chip, open) => {
                  toggleChipSelector(open);
                },
                onToggle: toggleChipSelector,
                open: open,
                view: "radial",
                "data-open": open,
                "data-e2e": "chip-selector",
                chipSize: vertical ? 48 : undefined,
              })
            )
          )
        : /*#__PURE__*/ React.createElement(Button, {
            uppercase: true,
            icon: clearIcon,
            background: toolbar.clear,
            onClick: () => isUsable && clearBets(),
            disabled: !isUsable || !canPlaceBets || !totalBet || !hasBets,
            className: cx(denseButton),
            "data-e2e": "bet-toolbar-clear",
            "data-disabled": !totalBet,
          }),
      isHandheld &&
        /*#__PURE__*/ React.createElement(
          Button,
          _extends(
            {
              uppercase: true,
            },
            vertical
              ? {
                  label: clearLabel,
                }
              : {},
            {
              icon: clearIcon,
              background: toolbar.clear,
              onClick: () => isUsable && clearBets(),
              disabled: !isUsable || !canPlaceBets || !totalBet || !hasBets,
              className: cx(clearClassName, denseButton),
              "data-e2e": "bet-toolbar-clear",
              "data-disabled": !totalBet,
            }
          )
        ),
      /*#__PURE__*/ React.createElement(Button, {
        uppercase: true,
        label: undoLabel,
        icon: undoIcon,
        background: toolbar.undo,
        onClick: () => isUsable && historyPop(),
        disabled: !isUsable || !canPlaceBets || !hasHistory,
        className: cx(undoClassName),
        "data-e2e": "bet-toolbar-undo",
        "data-disabled": !hasHistory,
      })
    ),
    children
  );
}

BetToolbar.MOBILE_HEIGHT = MOBILE_HEIGHT;
const mapStateToProps = applySpec({
  hasBets: compose(not, isEmpty, currentBetsSelector),
  hasHistory: compose(lt(1), length, betsHistorySelector),
  lastBets: lastBetsSelector,
  balance: userBalanceSelector,
  totalBet: totalBetSelector,
  canPlaceBets: canPlaceBetsSelector,
  uiState: uiSelector,
});
const mapDispatchToProps = {
  historyPop: betActions.history.pop,
  clearBets: betActions.bet.clear,
  rebet: betActions.bet.rebet,
  double: betActions.bet.double,
};
export default connect(mapStateToProps, mapDispatchToProps)(BetToolbar);
