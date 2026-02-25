import { useMemo } from "react";
import {
  COLORS,
  PLACE_YOUR_BETS,
  NO_MORE_BETS,
  LAST_BETS,
  DISCONNECTED,
  RECONNECTING,
  TABLE_CLOSED,
  INSURANCE_CALLS,
  ROUND_CANCELLED,
} from "../../constants/es";
import { useGameStatus } from "./useGameStatus";
import { useGameTimer } from "./useGameTimer";
const cache = new Map();

function roundToZero(s) {
  return s > 0 ? Math.floor : Math.ceil;
}

function parseTime(s) {
  return [
    /* minutes: */
    roundToZero(s)((s / 60) % 60),
    /* seconds: */
    roundToZero(s)(s % 60),
  ];
}

function getTimeString(s) {
  if (cache.has(s)) return cache.get(s);
  /* eslint-disable max-len */

  const timeString = parseTime(s).reduce(
    (acc, x) =>
      acc
        ? `${acc}:${x ? String(x).padStart(2, "0") : ""}`
        : acc + (x ? String(x).padStart(2 - !acc, "0") : ""),
    ""
  );
  /* eslint-enable max-len */

  cache.set(s, timeString);
  return timeString;
}

const defaultStateColors = {
  [PLACE_YOUR_BETS]: COLORS.GREEN || "#b4de85",
  [INSURANCE_CALLS]: COLORS.GREEN || "#b4de85",
  [LAST_BETS]: COLORS.ORANGE || "#ffc86e",
  [DISCONNECTED]: COLORS.RED || "#ff252f",
  [RECONNECTING]: COLORS.RED || "#ff252f",
  [TABLE_CLOSED]: COLORS.RED || "#ff252f",
  LOW_BALANCE: COLORS.RED || "#ff252f",
};
export function useGameProgress({
  // newline
  bettingStates = [PLACE_YOUR_BETS, LAST_BETS],
  startStates = [PLACE_YOUR_BETS],
  stopStates = [NO_MORE_BETS, ROUND_CANCELLED],
  stateColors = defaultStateColors,
} = {}) {
  const state = useGameStatus();
  const { timeLeft = 0, totalTime = 0 } = useGameTimer({
    startStates,
    stopStates,
  });
  const timeString = useMemo(() => getTimeString(timeLeft / 1000), [timeLeft]);
  const progress = (timeLeft || 0) / (totalTime || 0);
  stateColors = { ...defaultStateColors, ...stateColors };
  return {
    state:
      [PLACE_YOUR_BETS, LAST_BETS].includes(state) &&
      totalTime > 0 &&
      timeLeft <= 0
        ? NO_MORE_BETS
        : state,
    color: stateColors[state] || "transparent",
    timeLeft: (timeLeft || 0) / 1000,
    totalTime: (totalTime || 0) / 1000,
    timeString,
    progress: Number.isNaN(progress) || progress === Infinity ? 0 : progress,
    areBetsOpen: bettingStates.includes(state),
  };
}
