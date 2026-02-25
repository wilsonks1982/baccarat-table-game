import React, { Fragment } from "react";
import { func, object, bool, number } from "prop-types";
import { Spinner } from "../../../../components";
import { Icon, Scrollable } from "../../../../primitives";
import { isObject, isEmpty } from "../../../../utils";
import { both } from "ramda";
import { arrowLeftIcon, arrowRightIcon } from "../icons";
import {
  Container,
  Center,
  Loader,
  Main,
  Header,
  Heading,
  BalanceInfo,
  Footer,
  Button,
  Spacer,
  Label,
  iconClassName,
} from "./style";
const isEmptyObject = both(isObject, isEmpty);

const RoundDetails = ({
  gameId,
  hasPrevious,
  hasNext,
  details,
  showDetails,
  detailsView,
  toggleHistory,
  togglePreviousGame,
  toggleNextGame,
  labels,
}) =>
  showDetails
    ? /*#__PURE__*/ React.createElement(
        Container,
        {
          id: "history-round-details",
        },
        isEmptyObject(details)
          ? /*#__PURE__*/ React.createElement(
              Loader,
              null,
              /*#__PURE__*/ React.createElement(Spinner, null)
            )
          : !details.error
          ? /*#__PURE__*/ React.createElement(
              React.Fragment,
              null,
              /*#__PURE__*/ React.createElement(
                Header,
                null,
                /*#__PURE__*/ React.createElement(
                  Heading,
                  null,
                  details.dealerName &&
                    /*#__PURE__*/ React.createElement(
                      "p",
                      null,
                      `${labels.dealer}: ${details.dealerName}`
                    ),
                  details.roundId &&
                    /*#__PURE__*/ React.createElement(
                      "p",
                      null,
                      `${labels.roundId}: ${details.roundId}`
                    )
                ),
                /*#__PURE__*/ React.createElement(
                  Heading,
                  null,
                  /*#__PURE__*/ React.createElement(
                    "p",
                    null,
                    `${labels.gameStart}: ${details.startDateTime}`
                  ),
                  /*#__PURE__*/ React.createElement(
                    "p",
                    null,
                    `${labels.gameEnd}: ${details.endDateTime}`
                  )
                )
              ),
              /*#__PURE__*/ React.createElement(
                Main,
                null,
                /*#__PURE__*/ React.createElement(
                  Scrollable,
                  null,
                  /*#__PURE__*/ React.createElement(
                    "section",
                    null,
                    detailsView({ ...details, labels, gameId }),
                    /*#__PURE__*/ React.createElement(
                      BalanceInfo,
                      null,
                      /*#__PURE__*/ React.createElement(
                        "span",
                        null,
                        /*#__PURE__*/ React.createElement(
                          "p",
                          null,
                          labels.balanceBeforeRound
                        ),
                        /*#__PURE__*/ React.createElement(
                          "p",
                          null,
                          details.formattedStartBalance
                        )
                      ),
                      /*#__PURE__*/ React.createElement(
                        "span",
                        null,
                        /*#__PURE__*/ React.createElement(
                          "p",
                          null,
                          labels.balanceAfterRound
                        ),
                        /*#__PURE__*/ React.createElement(
                          "p",
                          null,
                          details.formattedEndBalance
                        )
                      )
                    )
                  )
                )
              )
            )
          : /*#__PURE__*/ React.createElement(
              Center,
              null,
              /*#__PURE__*/ React.createElement(
                "span",
                null,
                labels.noRoundDetailsMessage
              )
            ),
        /*#__PURE__*/ React.createElement(
          Footer,
          null,
          hasPrevious
            ? /*#__PURE__*/ React.createElement(
                Button,
                {
                  style: {
                    border: "none",
                  },
                  onClick: togglePreviousGame,
                },
                /*#__PURE__*/ React.createElement(Icon, {
                  svg: arrowLeftIcon,
                  disabled: true,
                  className: iconClassName,
                }),
                /*#__PURE__*/ React.createElement(
                  Label,
                  null,
                  labels.previousGame
                )
              )
            : /*#__PURE__*/ React.createElement(Spacer, null),
          /*#__PURE__*/ React.createElement(
            Button,
            {
              style: {
                flex: hasPrevious || hasNext ? 1 : 2,
              },
              onClick: toggleHistory,
            },
            /*#__PURE__*/ React.createElement(
              "span",
              null,
              labels.accountHistory
            )
          ),
          hasNext
            ? /*#__PURE__*/ React.createElement(
                Button,
                {
                  style: {
                    border: "none",
                  },
                  onClick: toggleNextGame,
                },
                /*#__PURE__*/ React.createElement(Label, null, labels.nextGame),
                /*#__PURE__*/ React.createElement(Icon, {
                  svg: arrowRightIcon,
                  disabled: true,
                  className: iconClassName,
                })
              )
            : /*#__PURE__*/ React.createElement(Spacer, null)
        )
      )
    : null;

RoundDetails.propTypes = {
  gameId: number,
  hasNext: bool,
  hasPrevious: bool,
  details: object,
  showDetails: bool,
  detailsView: func,
  toggleHistory: func,
  togglePreviousGame: func,
  toggleNextGame: func,
  labels: object,
};
RoundDetails.defaultProps = {
  details: {},
  detailsView: () => {},
  toggleHistory: () => {},
  togglePreviousGame: () => {},
  toggleNextGame: () => {},
  labels: {},
};
export default RoundDetails;
