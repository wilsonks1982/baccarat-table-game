/* eslint-disable no-unused-vars */
import { concat, of, from, empty, interval } from "rxjs";
import {
  switchMap,
  flatMap,
  catchError,
  tap,
  map,
  ignoreElements,
  filter,
  delay,
  delayWhen,
  first,
  pluck,
} from "rxjs/operators";
import { compose } from "ramda";
import { ofType, combineEpics } from "redux-observable";
import VideoPlayer from "../../../views/GameVideo/VideoPlayer";
import { fetchCDNList, isNoMoreBets, camelize } from "./utils";
import { NO_VIDEO_DIALOG, VIDEO_ERROR_DIALOG } from "../../constants/dialog";
import {
  volumeSelector,
  roundStatusSelector,
  gameIdSelector,
  videoReconnectSelector,
} from "../../selectors";
import { notificationSelector } from "../../selectors/notification";
import authActions from "../../actions/auth";
import socketActions from "../../actions/socket";
import videoActions from "../../actions/video";
import dialogActions from "../../actions/dialog";
import notificationActions from "../../actions/notification";
import roundActions from "../../actions/round";
const { auth } = authActions;
const { socket } = socketActions;
const { video } = videoActions;
const { dialog } = dialogActions;
const { notification } = notificationActions;
const { round } = roundActions;

export const GAME_IDS_WITH_FULLWIDTH_VIDEO = ["27", 27, "29", 29, "35", 35];
const isFullWidth = compose(
  Array.prototype.includes.bind(GAME_IDS_WITH_FULLWIDTH_VIDEO),
  gameIdSelector
);

const videoEpic = (action$, state$) =>
  action$.pipe(
    ofType(auth.success),
    switchMap(() =>
      from(fetchCDNList(state$.value)).pipe(
        flatMap((data) =>
          of(
            video.set({
              cdnList: camelize(data),
              fullWidth: isFullWidth(state$.value),
            }),
            video.success(),
            socket.request()
          )
        )
      )
    ),
    catchError(() => of(video.failure()))
  );

const videoFailureEpic = (action$) =>
  action$.pipe(
    ofType(video.failure),
    map(() =>
      dialog.add({
        name: NO_VIDEO_DIALOG,
      })
    )
  );

const videoErrorEpic = (action$, state$) =>
  action$.pipe(
    ofType(video.error),
    pluck("payload"),
    filter(({ code, reason }) => reason !== "normal" && code !== 1007),
    switchMap(() => {
      const roundStatus = roundStatusSelector(state$.value);
      const count = videoReconnectSelector(state$.value);
      return !isNoMoreBets(roundStatus) && count && count < 5
        ? concat(
            of(
              notification.add({
                message: "notifications.video_unavailable",
              })
            ),
            of(video.reconnect()).pipe(delay(5000))
          )
        : of(
            dialog.add({
              name: isNoMoreBets(roundStatus)
                ? NO_VIDEO_DIALOG
                : VIDEO_ERROR_DIALOG,
            })
          ).pipe(
            delayWhen(() =>
              count
                ? action$.pipe(
                    ofType(round.set),
                    filter(({ payload }) => !isNoMoreBets(payload.roundStatus)),
                    first()
                  )
                : empty()
            )
          );
    })
  );

const videoSuspendedEpic = (action$) =>
  action$.pipe(
    ofType(video.error),
    pluck("payload"),
    filter(({ code } = {}) => code === 1007),
    switchMap(
      // eslint hack
      () =>
        interval(1000).pipe(
          filter(() => document.hasFocus()),
          first(),
          tap(() => VideoPlayer.play()),
          catchError(({ code, message }) =>
            of(
              video.failure({
                code,
                message,
              })
            )
          )
        )
    ),
    ignoreElements()
  );

const videoReconnectEpic = (action$, state$) =>
  action$.pipe(
    ofType(video.reconnect),
    tap(() => {
      const count = videoReconnectSelector(state$.value);

      if (count <= 5) {
        VideoPlayer.play();
      }
    }),
    ignoreElements()
  );

const videoPlayEpic = (action$, state$) =>
  action$.pipe(
    ofType(video.play),
    tap(() => {
      const { value: volume, muted } = volumeSelector(state$.value);

      try {
        VideoPlayer.volume(Number(volume) / 100);
        muted ? VideoPlayer.mute() : VideoPlayer.unmute();
      } catch (error) {}
    }),
    filter(() => {
      const { trigger } = notificationSelector(state$.value) || {};
      return trigger === `${video.error}`;
    }),
    map(() => notification.remove())
  );

const videoStopEpic = (action$) =>
  action$.pipe(
    ofType(video.stop),
    tap(() => VideoPlayer.pause()),
    ignoreElements()
  );

const videoResumeEpic = (action$, state$) =>
  action$.pipe(
    ofType(video.resume),
    tap(() => VideoPlayer.play()),
    ignoreElements()
  );

export default combineEpics(
  videoEpic,
  // videoFailureEpic,
  // videoErrorEpic,
  // videoSuspendedEpic,
  // videoReconnectEpic,
  // videoPlayEpic,
  // videoStopEpic,
  // videoResumeEpic
);
