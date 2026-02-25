import React, { lazy, useEffect, Suspense, useState } from "react";
import { func, object } from "prop-types";
import { connect } from "react-redux";
import { path, applySpec } from "ramda";
import { preventZoom } from "./util";
import configActions from "./store/actions/config";
import { errorSelector } from "./store/selectors/error";
import GameError from "./views/GameError";
const Game = /*#__PURE__*/ lazy(() => import("./views/Game"));

const App = ({ error = {}, preloaderConfig, configRequest }) => {
  const [loadGame, setLoadGame] = useState(false);
  /* eslint-disable react-hooks/exhaustive-deps */

  useEffect(() => {
    preventZoom();
    configRequest();
  }, []);
  /* eslint-enable react-hooks/exhaustive-deps */

  useEffect(() => {
    if (!error.code && preloaderConfig) {
      setLoadGame(true);
    }
  }, [error.code, preloaderConfig]);

  return error && error.code ? (
    <GameError error={error} />
  ) : loadGame ? (
    <Suspense fallback="">
      <Game />
    </Suspense>
  ) : null;
};

App.propTypes = {
  configRequest: func,
  preloaderConfig: object,
  error: object,
};

const mapStateToProps = applySpec({
  preloaderConfig: path(["config", "preloader"]),
  error: errorSelector,
});

const mapDispatchToProps = {
  configRequest: configActions.config.request,
};

export default connect(mapStateToProps, mapDispatchToProps)(App);
