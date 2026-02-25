import React, { memo, useCallback } from 'react';
import { bool, func, object, shape, string } from 'prop-types';
import { cx } from '@emotion/css';
import { Some } from 'flowr';
import bowser from 'bowser';
import { Scrollable } from '../../../../primitives';
import Day from './Day';
import playerHistoryActions from '../../../store/actions/playerHistory';
import { Container, Heading, Label, mobileHeading, Value, Wrapper } from './style';
import { useAppState } from '../../../hooks';

const getLocalValue = labels => key => {
  let localValue = key;

  try {
    localValue = labels[key.toLowerCase()] || key;
  } catch (e) {// meh
  }

  return localValue;
};

const isHandheld = bowser.mobile || bowser.tablet;
const MAX_ROUNDS = 300;
const {
  playerHistory
} = playerHistoryActions;

function HistoryList(props) {
  const [, dispatch] = useAppState(() => {});
  const {
    history,
    labels,
    onEntryClick = () => {},
    showDetailedView = false
  } = props;
  const onToggle = useCallback(day => {
    const {
      expandedDay
    } = history;

    if (expandedDay) {
      dispatch(playerHistory.success({
        expandedDay: undefined
      }));
    }

    if (expandedDay !== day) {
      dispatch(playerHistory.requestRounds({
        day
      }));
    }
  }, [dispatch, history]);
  const onShowMore = useCallback(day => {
    dispatch(playerHistory.requestRounds({
      day,
      loadMore: true
    }));
  }, [dispatch]);
  return /*#__PURE__*/React.createElement(Container, {
    id: "history-list"
  }, /*#__PURE__*/React.createElement(Scrollable, null, /*#__PURE__*/React.createElement(Wrapper, null, /*#__PURE__*/React.createElement(Heading, {
    className: cx({
      [mobileHeading]: isHandheld
    })
  }, /*#__PURE__*/React.createElement(Some, {
    at: isHandheld ? [1, 2, 3] : [0, 1]
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, labels.numberOfDays)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, labels.roundsPlayed), /*#__PURE__*/React.createElement(Value, null, history.played)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, labels.totalBet), /*#__PURE__*/React.createElement(Value, null, history.totalBet)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, labels.totalWin), /*#__PURE__*/React.createElement(Value, null, history.totalWin)))), Object.entries(history.days).map(([key, dayObj]) => {
    var _key, _history$rounds;

    const {
      day = '',
      dayNo,
      month = '',
      roundsNumber
    } = dayObj;
    const rounds = (_key = ((_history$rounds = history.rounds) !== null && _history$rounds !== void 0 ? _history$rounds : {})[key]) !== null && _key !== void 0 ? _key : [];
    return /*#__PURE__*/React.createElement(Day, {
      key: key,
      showDetailedView,
      day: getLocalValue(labels)(day),
      dayNo,
      month: getLocalValue(labels)(month),
      allRoundsDisplayed: rounds.length >= roundsNumber || roundsNumber < MAX_ROUNDS,
      entries: rounds,
      date: key,
      expanded: key === history.expandedDay,
      onToggle,
      onShowMore,
      onEntryClick,
      labels,
      isHandheld
    });
  }))));
}

HistoryList.propTypes = {
  history: object,
  labels: shape({
    id: string.isRequired,
    bet: string.isRequired,
    win: string.isRequired,
    roundsPlayed: string.isRequired,
    totalBet: string.isRequired,
    totalWin: string.isRequired,
    numberOfDays: string.isRequired,
    showMore: string.isRequired // days
    // months

  }).isRequired,
  onEntryClick: func,
  showDetailedView: bool
};
HistoryList.defaultProps = {
  history: {},
  onEntryClick: () => {},
  showDetailedView: true
};
export default /*#__PURE__*/memo(HistoryList);