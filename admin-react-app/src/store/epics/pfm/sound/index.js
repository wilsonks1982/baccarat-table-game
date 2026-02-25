import { Howl, Howler } from "howler";
import { fromEvent } from "rxjs";
import {
  tap,
  ignoreElements,
  first,
  filter,
  map,
  pluck,
  skipUntil,
} from "rxjs/operators";
import { ofType, combineEpics } from "redux-observable";
import { hasPath } from "ramda";

import cardActions from "../../../actions/cards";
import betActions from "../../../actions/pfm/bet";
import roundActions from "../../../actions/pfm/round";
import dialogActions from "../../../actions/pfm/dialog";
import appActions from "../../../actions/pfm/app";
import gameActions  from "../../../actions/pfm/game";
import socketActions  from "../../../actions/pfm/socket";

import coinSound1 from "../../../../assets/sounds/coin.wav";
import cardSlide1 from "../../../../assets/sounds/cardSlide1.wav";
import winSound1 from "../../../../assets/sounds/game-win.mp3";

import { GAME_RESULT } from "../../../../constants/socketMessages";

import {
  gameSoundsSelector,
  volumeSelector,
  isGameStartedSelector,
} from "../../../selectors";


var bet = betActions.bet;
var round = roundActions.round;
var dialog = dialogActions.dialog;
var app = appActions.app;
var cards = cardActions.cards;
var socket = socketActions.socket;


var coinSound = new Howl({
  src: [coinSound1],
});

var cardSound = new Howl({
  src: [cardSlide1],
});

var winSound = new Howl({
  src: [winSound1],
});

var updateHowlerSettings = function updateHowlerSettings(state) {
  const { volume, muted } = volumeSelector(state);
  const gameSounds = gameSoundsSelector(state);

  Howler.volume(100);
  Howler.mute(muted || !gameSounds);
};

var initEpic = function initEpic(action$, state$) {
  return action$.pipe(
    ofType(round.set),
    first(),
    tap(function () {
      updateHowlerSettings(state$.value);
    }),
    ignoreElements()
  );
};

var betSoundsEpic = function soundsEpic(action$, state$) {
  return action$.pipe(
    ofType(bet.set, bet.clear, bet.rebet, bet.double),
    filter(function () {
      return isGameStartedSelector(state$.value);
    }),
    tap(function () {
      console.log('playing Coin Sound')
      coinSound.play();
    }),
    ignoreElements()
  );
};

var cardSoundsEpic = function cardEpic(action$, state$) {
  return action$.pipe(
    ofType(cards.set),
    filter(function () {
      return isGameStartedSelector(state$.value);
    }),
    tap(function () {
      console.log('playing Card Sound')

      cardSound.play();
    }),
    ignoreElements()
  );
};

var winSoundEpic = function winEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === GAME_RESULT),
    tap(function () {
      console.log('playing Winning Sound')
      winSound.play();
    }),
    ignoreElements()
  );
};

export default combineEpics(
  initEpic,
  betSoundsEpic,
  cardSoundsEpic,
  winSoundEpic
);
