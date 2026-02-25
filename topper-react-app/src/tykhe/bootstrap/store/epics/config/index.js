import { concat, of, from } from "rxjs";
import { switchMap, mergeMap, catchError } from "rxjs/operators";
import { ofType } from "redux-observable";

import {
  fetchInitialData,
  pluckErrorCode,
  pluckAuthParams,
  pluckDefinitions,
  pluckPreloader,
  pluckLocale,
  pluckGame,
  pluckGameTypes,
  pluckLanguage,
  pluckSkin,
} from "./utils";

import { setTheme } from "../../../theme";
import { CODES } from "../../constants/error";

import configActions from "../../actions/config";
import authActions from "../../actions/auth";
import gameActions from "../../actions/game";
import localeActions from "../../actions/locale";
import pingActions from "../../actions/ping";

var config = configActions.config;
var locale = localeActions.locale;
var game = gameActions.game;
var auth = authActions.auth;
var ping = pingActions.ping;

const configEpic = (action$, state$) =>
  action$.pipe(
    ofType(config.request),
    switchMap(function () {
      return from(fetchInitialData());
    }),
    mergeMap((data) => {
      if (data.error) {
        return of(
          config.failure({
            code: CODES[data.error],
            ...data,
          })
        );
      }

      const authParamsObj = pluckAuthParams(data);
      const definitionsObj = pluckDefinitions(data);
      const skin = pluckSkin(data);
      const preloaderObj = pluckPreloader(data);
      const gameTypesObj = pluckGameTypes(data);
      const errorCode = pluckErrorCode(data);
      const languageObj = pluckLanguage(data);
      const localeObj = pluckLocale(data);
      const gameObj = pluckGame(data);
      const error = { code: errorCode };

      // setTheme(skin);
      return concat(
        of(
          config.set({
            authParams: pluckAuthParams(data),
            definitions: pluckDefinitions(data),
            skin: pluckSkin(data),
            preloader: pluckPreloader(data),
            gameTypes: pluckGameTypes(data),
            errorCode: errorCode,
            general: {
              language: pluckLanguage(data),
            },
          }),
          locale.set(pluckLocale(data)),
          game.set(pluckGame(data))
        ),
        error.code
          ? of(config.failure(error))
          : of(config.success(), auth.request(), ping.request())
      );
    }),
    catchError(function () {
      return of(
        config.failure({
          code: 1,
          title: "errors.game_load_failure_title",
          description: "errors.game_load_failure_desc",
          actionLabel: "general.go_back",
        })
      );
    })
  );

export default configEpic;
