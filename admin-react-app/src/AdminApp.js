import React from "react";
import ReactDOM from "react-dom";
import { Provider as ReduxProvider } from "react-redux";
import { HashRouter } from "react-router-dom";
import { ChakraProvider } from '@chakra-ui/react'
import { extendTheme, withDefaultColorScheme, withDefaultSize } from "@chakra-ui/react"

const root = document.getElementById("root");
const app = document.getElementById("app");

document.body.classList.add("desktop-body");
app.classList.add("desktop-app");


import App from "./App";
import { stateSubject, state$, socket$ } from "./streams";
import createStore from "./store";
import './style.js'

function getScaleRatio() {
  const { innerWidth, innerHeight } = window;
  const r = Math.min(innerWidth / 1920, innerHeight / 1200);
  window.scaleRatio = r;
  return r;
}

function scaleUI() {
  app.style.transform = "scale(".concat(getScaleRatio(), ")");
}




// 2. Call `extendTheme` and pass your custom values
const customTheme = extendTheme({
  styles: {
    global: {
      body: {
        
      }
    },
  },
  fonts: {
    body: "Roboto",
    heading: "serif",
    mono: "monospace",
  },
  fontSizes: {
    xs: "1rem",
    sm: "1rem",
    md: "1.25rem",
    lg: "1.25rem",
    xl: "1.25rem",
    "2xl": "1.25rem",
    "3xl": "1.5rem",
    "4xl": "2rem",
    "5xl": "5rem",
    "6xl": "6rem",
    "7xl": "7rem",
    "8xl": "8rem",
    "9xl": "9rem",
  },
  zIndices: {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800,
  },
})

class AdminApp {
  

  init = () => {
    const {store} = createStore();

    Object.defineProperty(state$, "dispatch", {
      writable: false,
      enumerable: false,
      value: store.dispatch.bind(store),
    });

    store.subscribe(function () {
      console.log(`A Redux Store State Update Triggered...${store.getState()}`);
      stateSubject.next(store.getState());
    });

    
    this.store = store;
    this.mountApp();
    this.setupResponsive();

  };


  mountApp = () => {
    if (document.getElementById("root")) {
      ReactDOM.render(
        <ChakraProvider theme={customTheme}>
          <ReduxProvider store={this.store}>
            <HashRouter>
              <App />
            </HashRouter>
          </ReduxProvider>
        </ChakraProvider>,
        document.getElementById("root")
      );
    }
    1;
  };

  setupResponsive = () => {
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
  }
}

export default AdminApp;
