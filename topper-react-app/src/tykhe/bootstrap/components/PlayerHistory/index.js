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

function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    obj[key] = value;
  }
  return obj;
}

import React, { Component, lazy, Suspense } from "react";
import { bool, func, object } from "prop-types";
import { cx } from "@emotion/css";
import { isNil, path } from "ramda";
import HistoryList from "./HistoryList";
import RoundDetails from "./RoundDetails";
import { Container, detailsView } from "./style";
import { GAME_ID_TO_SLUGS_MAP, GAME_SLUGS } from "../../constants/game";

const getDetailedHistoryView = (gameSlug) => {
  if (isNil(gameSlug)) return null;

  switch (gameSlug) {
    case GAME_SLUGS.BJ:
      // return import("./RoundDetails/views/BlackJack");

    case GAME_SLUGS.ROU:
      return import("./RoundDetails/views/Roulette");

    case GAME_SLUGS.BAC:
      // return import("./RoundDetails/views/Baccarat");

    case GAME_SLUGS.ANDAR:
    case GAME_SLUGS.UAB:
    case GAME_SLUGS.OTTAB:
      // return import("./RoundDetails/views/AndarBahar");

    case GAME_SLUGS.TCP:
      // return import("./RoundDetails/views/ThreeCardPoker");

    case GAME_SLUGS.BOTP:
      // return import("./RoundDetails/views/BetOnTeenPatti");

    case GAME_SLUGS.ODTP:
      // return import("./RoundDetails/views/OneDayTeenPatti");

    case GAME_SLUGS.ODTP_BL:
      // return import("./RoundDetails/views/OneDayTeenPatti/BackAndLay");

    case GAME_SLUGS.CH:
      // return import("./RoundDetails/views/CasinoHoldem");

    case GAME_SLUGS.L7:
      // return import("./RoundDetails/views/Lucky7");

    case GAME_SLUGS.TTC:
      // return import("./RoundDetails/views/ThirtyTwoCards");

    case GAME_SLUGS.SICBO:
      // return import("./RoundDetails/views/SicBo");

    case GAME_SLUGS.RP:
      // return import("./RoundDetails/views/RussianPoker");

    default:
      return null;
  }
};

class PlayerHistory extends Component {
  constructor() {
    super();

    _defineProperty(this, "toggleDetails", (entry) => {
      const { showDetailedView } = this.props;
      const importViewPromise =
        showDetailedView &&
        getDetailedHistoryView(GAME_ID_TO_SLUGS_MAP[entry.gameId]);
      this.DetailedViewComponent = importViewPromise
        ? /*#__PURE__*/ lazy(() => importViewPromise)
        : null;

      if (this.DetailedViewComponent) {
        this.setState(
          {
            showDetails: true,
            roundId: entry.roundId,
            index: entry.index,
            entryGameId: entry.gameId,
          },
          () => {
            this.props.onEntryClick(entry);
          }
        );
      }
    });

    _defineProperty(this, "toggleNeighbourDetails", (i) => {
      const entry = path(["history", "entries", i])(this.props);
      entry && this.toggleDetails(entry);
    });

    _defineProperty(this, "togglePreviousGame", () => {
      const { index } = this.state;
      this.toggleNeighbourDetails(index - 1);
    });

    _defineProperty(this, "toggleNextGame", () => {
      const { index } = this.state;
      this.toggleNeighbourDetails(index + 1);
    });

    _defineProperty(this, "toggleHistory", () => {
      this.setState({
        showDetails: false,
        roundId: null,
        index: -1,
      });
    });

    _defineProperty(this, "renderDetailedViewComponent", (detailsProps) => {
      const { DetailedViewComponent } = this;
      return /*#__PURE__*/ React.createElement(
        Suspense,
        {
          fallback: null,
        },
        /*#__PURE__*/ React.createElement(DetailedViewComponent, detailsProps)
      );
    });

    this.state = {
      showDetails: false,
      roundId: null,
      index: -1,
      entryGameId: null,
    };
  }

  componentDidUpdate(prevProps) {
    // hide detailed history when the drawer closes forcing the details to be
    // fetched again when the user wants to see a previously saw round.
    // Fetching again is useful if there are user made changes between history
    // detailed rounds views (eg: user change language)
    if (
      prevProps.isDrawerOpen &&
      !this.props.isDrawerOpen &&
      this.state.showDetails
    ) {
      this.toggleHistory();
    }
  }

  render() {
    const { props, renderDetailedViewComponent } = this;
    const { showDetails, roundId, entryGameId } = this.state;
    return /*#__PURE__*/ React.createElement(
      Container,
      {
        id: "player-history",
        className: cx({
          [detailsView]: !!showDetails,
        }),
      },
      /*#__PURE__*/ React.createElement(
        HistoryList,
        _extends({}, props, {
          onEntryClick: this.toggleDetails,
        })
      ),
      /*#__PURE__*/ React.createElement(
        RoundDetails,
        _extends({}, props, {
          gameId: entryGameId,
          detailsView: renderDetailedViewComponent,
          details: props.history.roundDetails[roundId],
          hasNext: false,
          hasPrevious: false, // hasNext={index < props.history.entries.length - 1}
          // hasPrevious={index > 0}
          showDetails: showDetails,
          toggleHistory: this.toggleHistory,
          togglePreviousGame: this.togglePreviousGame,
          toggleNextGame: this.toggleNextGame,
        })
      )
    );
  }
}

PlayerHistory.propTypes = {
  onEntryClick: func,
  showDetailedView: bool,
  history: object,
  isDrawerOpen: bool,
};
PlayerHistory.defaultProps = {
  onEntryClick: () => {},
  showDetailedView: true,
};
export default PlayerHistory;
