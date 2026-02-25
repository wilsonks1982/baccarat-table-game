var _config$props;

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

/* eslint-disable eqeqeq */
import React, { useMemo } from "react";
import bowser from "bowser";
import { object, func, number, oneOfType, string } from "prop-types";
import { connect } from "react-redux";
import { applySpec } from "ramda";
import { Notification } from "../../../primitives";
import { useIntl } from "../../hooks";
import { notificationSelector } from "../../store/selectors/notification";
import { gameIdSelector } from "../../store/selectors";
import notificationActions from "../../store/actions/notification";
import config from "../../config";
const isHandheld = bowser.mobile || bowser.tablet;
/**
 * NOTE:
 * Games with DECISIONS have bigger <GameTools /> and as such we have to adjust the position
 * of the <GameNotifications /> component
 */
// BlackJack and TCP

const DECISION_GAME_IDS = [1, 10, 12, 17, 15];

function getNotificationStyle(gameId) {
  return {
    color: "#8093c0",
    ...(!isHandheld && {
      marginTop: `${DECISION_GAME_IDS.includes(Number(gameId)) ? 36 : 30}%`,
    }),
  };
}

const configProps =
  config === null || config === void 0
    ? void 0
    : (_config$props = config.props) === null || _config$props === void 0
    ? void 0
    : _config$props.GameNotifications;

const GameNotifications = ({ notification, removeNotification, gameId }) => {
  const { message } = useIntl({
    keys: {
      message: (notification || {}).message || "",
    },
    variables: { ...(notification || {}).variables },
  });
  const style = useMemo(() => getNotificationStyle(gameId), [gameId]);
  return /*#__PURE__*/ React.createElement(
    Notification,
    _extends(
      {
        message: message,
        on: !!notification,
        delay: (notification || {}).delay,
        onClose: removeNotification,
      },
      configProps,
      {
        style: {
          ...style,
          ...(configProps === null || configProps === void 0
            ? void 0
            : configProps.style),
        },
      }
    )
  );
};

GameNotifications.propTypes = {
  notification: object,
  removeNotification: func,
  gameId: oneOfType([number, string]),
};
export default connect(
  applySpec({
    notification: notificationSelector,
    gameId: gameIdSelector,
  }),
  {
    removeNotification: notificationActions.notification.remove,
  }
)(GameNotifications);
