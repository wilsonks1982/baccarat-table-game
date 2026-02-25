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

/* eslint-disable react/prop-types */
import React, { memo, useEffect } from "react";
import { ProgressBar } from "../../../primitives";
import {
  CALL_BETS,
  CALL_BETS_DECISION,
  INSURANCE_CALLS,
  LAST_BETS,
  NO_MORE_BETS,
  PLACE_YOUR_BETS,
  ROUND_CANCELLED,
} from "../../../constants/es";
import { applySpec } from "ramda";
import { camelize } from "humps";
import { useAppState, useGameProgress, useIntl } from "../../hooks";
import roundActions from "../../store/actions/round";
import { progressBarSelector } from "../../store/selectors/ui";
const intlKeys = {
  disconnected: "game_status.disconnected",
  gameResult: "game_status.game_result",
  lastBets: "game_status.last_bets",
  loading: "game_status.loading",
  noMoreBets: "game_status.no_more_bets",
  waitForNextGame: "game_status.wait_for_next_game",
  waitForNextRound: "game_status.wait_for_next_round",
  placeYourBets: "game_status.place_your_bets",
  reconnecting: "game_status.reconnecting",
  tableClosed: "game_status.table_closed",
  callbets: "game_status.call_bets",
  insurancecalls: "game_status.insurance",
  ROUND_CANCELLED: "game_status.round_cancelled",
};
const spec = applySpec({
  progressBar: progressBarSelector,
});

function ConnectedProgressBar({ noProgress, ...props }) {
  const prgrs = useGameProgress({
    startStates: [PLACE_YOUR_BETS, CALL_BETS, INSURANCE_CALLS],
    stopStates: [NO_MORE_BETS, CALL_BETS_DECISION, ROUND_CANCELLED],
    stateColors: {
      [CALL_BETS]: "#b4de85",
      [CALL_BETS_DECISION]: "transparent",
    },
  });
  const [{ progressBar }, dispatch] = useAppState(spec);
  const locales = useIntl({
    keys: intlKeys,
  });
  const { areBetsOpen, timeLeft, state } = prgrs;
  useEffect(() => {
    const updateToLastBets =
      areBetsOpen && state !== LAST_BETS && timeLeft <= 5 && timeLeft > 0;

    if (updateToLastBets) {
      dispatch(
        roundActions.round.set({
          roundStatus: LAST_BETS,
        })
      );
    }
  }, [state, timeLeft, areBetsOpen, dispatch]);
  return /*#__PURE__*/ React.createElement(
    ProgressBar,
    _extends(
      {},
      prgrs,
      noProgress || prgrs.totalTime <= 0
        ? {
            progress: -1,
          }
        : {},
      progressBar,
      {
        label:
          progressBar.label ||
          locales[camelize((prgrs.state || "").toLowerCase())],
      },
      props
    )
  );
}

export default /*#__PURE__*/ memo(ConnectedProgressBar);
