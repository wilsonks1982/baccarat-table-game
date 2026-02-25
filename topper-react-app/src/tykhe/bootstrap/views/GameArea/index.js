import React, {
  lazy,
  Suspense,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { connect } from "react-redux";
import { cx } from "@emotion/css";
import { applySpec } from "ramda";
import bowser from "bowser";
import { Provider as BoardToggleProvider } from "../../contexts/boardToggle";

import { Container } from "./style";

import config from "../../config";
import { GAME_RESULT } from "../../../constants/es";
import {
  canPlaceBetsSelector,
  roundStatusSelector,
  winningNumberSelector,
} from "../../store/selectors";

const GameHeader = lazy(
  config.components.GameHeader || (() => import("../GameHeader"))
);

const GameMenu = lazy(
  config.components.GameMenu || (() => import("../GameMenu"))
);

const GameWidgets = lazy(
  config.components.GameWidgets || (() => import("../GameWidgets"))
);

const StatsWheel = lazy(
  config.components.StatsWheel ||
    (() => Promise.resolve({ default: () => null }))
);

const StatsTable = lazy(
  config.components.StatsTable ||
    (() => Promise.resolve({ default: () => null }))
);

const PreviousSpinsStack = lazy(
  config.components.PreviousSpinsStack ||
    (() => Promise.resolve({ default: () => null }))
);

const GameBoard = lazy(
  config.components.GameBoard ||
    (() => Promise.resolve({ default: () => null }))
);

const GameNotifications = lazy(
  config.components.GameNotifications || (() => import("../GameNotifications"))
);

const GameFooter = lazy(
  config.components.GameFooter || (() => import("../GameFooter"))
);
const GameResults = lazy(
  config.components.GameResults || (() => import("../GameResults"))
);

const VideoPlayer = lazy(
  config.components.VideoPlayer || (() => import("../GameVideo/VideoPlayer"))
);

const Racetrack = lazy(
  config.components.Racetrack ||
    (() => Promise.resolve({ default: () => null }))
);

import BetToolbar from "../../components/BetToolbar";
import {
  betToolbarClassName,
  chipSelectorClassName,
  hiddenClassName,
  visibleClassName,
} from "../../components/style";
import ChipSelector from "../../components/ChipSelector";

import { useAppState } from "../../hooks";
import { shouldShowJackpotSelector } from "../../store/selectors/jackpot";
const shouldShowJackpotSpec = applySpec({
  isJackpotEnabled: shouldShowJackpotSelector,
});

function GameArea({ roundStatus, canPlaceBets, winningNumber }) {
  return (
    <Container>
      <Suspense fallback="">
        <BoardToggleProvider>
          <GameBoard />
          {/* <GameResults style={{ height: `24%` }} /> */}
        </BoardToggleProvider>
      </Suspense>
    </Container>
  );
}

const mapStateToProps = applySpec({
  roundStatus: roundStatusSelector,
  canPlaceBets: canPlaceBetsSelector,
  winningNumber: winningNumberSelector,
});

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(GameArea);
