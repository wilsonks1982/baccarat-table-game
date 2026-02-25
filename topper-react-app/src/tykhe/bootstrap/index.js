import bowser from "bowser";
import React from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import "normalize.css";
import "./styles";
import config from "./config";
import { setDevice } from "./util";
import App from "./App";
import isElectron from "is-electron";

import createStore from "./store";
import { stateSubject, state$, socket$ } from "./streams";
export { state$, socket$ };

export { actions, constants, selectors } from './store';
export * from './theme';
export * from './hooks';
export * from './providers'
export * from './contexts';

import { dialogActions } from "./store/actions";

// import { payoutsEpic } from './store/epics/config';
// import ProgressBar from './components/ProgressBar';
// window.VERSION = process.env.VERSION;

const bootstrap = function bootstrap(compileConfig) {
  const root = document.getElementById("root");
  const app = document.getElementById("app");

  console.log("I am bootstraping")

  setDevice();

  const _config = compileConfig();

  const {
    store: { epics, reducers },
  } = _config;
  Object.assign(config, _config);

  function getScaleRatio() {
    const { innerWidth, innerHeight } = window;
    const r = Math.min(innerWidth / 1920, innerHeight / 1080);
    window.scaleRatio = r;
    return r;
  }

  function scaleUI() {
    app.style.transform = "scale(".concat(getScaleRatio(), ")");
  }

  function render() {
    const { store } = createStore({ reducers, epics });


    Object.defineProperty(state$, "dispatch", {
      writable: false,
      enumerable: false,
      value: store.dispatch.bind(store),
    });

    store.subscribe(function () {
      stateSubject.next(store.getState());
    });

    document.body.classList.add("desktop-body");
    app.classList.add("desktop-app");

    var timeout;
    window.addEventListener(
      "resize",
      function () {
        if (timeout) {
          window.cancelAnimationFrame(timeout);
        }

        timeout = window.requestAnimationFrame(scaleUI);
      },
      false
    );

    scaleUI();

    console.log(`Is running in Electron Environment = ${isElectron()}`);

    if (isElectron()) {
      
      window.ipcBetter.answerMain('login-request', async user => {
        console.log('User Trying to Login',user)
        store.dispatch(dialogActions.login.request({user}))
        return 'Ok';
      });

      console.log("Electron Enabled!")
      console.log(window.ipcRenderer);
      console.log(window.ipcBetter);
      // Window to-> Node Single Call Handlshake
      (async () => {
        const emoji = await window.ipcBetter.callMain('get-emoji', 'unicorn');
        console.log(emoji);
        //=> '🦄'
      })();
    }

    
    ReactDOM.render(
      <Provider store={store}>
        <App />
      </Provider>,
      root
    );
  }

  render();
};

export default bootstrap;
