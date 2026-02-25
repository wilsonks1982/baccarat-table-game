import { useState, useEffect } from "react";
import { applySpec, always } from "ramda";
import {
  PLACE_YOUR_BETS,
  NO_MORE_BETS,
  ROUND_CANCELLED,
} from "../../constants/es";
import { interval } from "rxjs";
import { scan, takeWhile, filter } from "rxjs/operators";
import { useAppState } from "./useAppState";
import { useGameStatus } from "./useGameStatus";
import { gameTimerSelector } from "../store/selectors";
const spec = applySpec({
  timer: gameTimerSelector,
});
export function useGameTimer(
  {
    // newline
    startStates = [PLACE_YOUR_BETS],
    stopStates = [NO_MORE_BETS, ROUND_CANCELLED],
  } = {},
  predicate = always(true)
) {
  const [{ timer }] = useAppState(spec);
  const [timeLeftMS, tick] = useState(timer.timeLeft * 1000);
  const gameStatus = useGameStatus(
    (v) =>
      startStates.includes(v.gameStatus) || stopStates.includes(v.gameStatus)
  );
  useEffect(() => {
    if (stopStates.includes(gameStatus)) {
      tick(0);
    }
  }, [stopStates, gameStatus]);
  useEffect(() => {
    if (!startStates.includes(gameStatus)) return () => {};
    tick(timer.timeLeft * 1000);
    const sub = interval(1000)
      .pipe(
        scan((acc) => acc - 1000, timer.timeLeft * 1000),
        takeWhile((t) => t >= 0),
        filter(predicate)
      )
      .subscribe({
        next: (v) => tick(v),
      });
    return () => sub.unsubscribe(); // Intentionally left out predicate and startStates from the dependecy array
    // eslint-disable-next-line
  }, [timer.timeLeft, timer.totalTime, gameStatus]);
  const timeLeft = timeLeftMS;
  return {
    ...timer,
    totalTime: timer.totalTime * 1000,
    timeLeft: timeLeft < 0 ? 0 : timeLeft,
  };
}
