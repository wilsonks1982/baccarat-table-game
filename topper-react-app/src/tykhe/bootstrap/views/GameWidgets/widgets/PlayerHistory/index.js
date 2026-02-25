function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

import React, { Component } from 'react';
import { func, object, bool } from 'prop-types';
import { connect } from 'react-redux';
import { isEmpty } from 'ramda';
import bowser from 'bowser';
import { cx } from '@emotion/css';
import PlayerHistory from '../../../../components/PlayerHistory';
import { IntlProvider } from '../../../../providers';
import playerHistoryActions from '../../../../store/actions/playerHistory';
import { daysLocaleSelector, monthsLocaleSelector, uiLocaleSelector } from '../../../../store/selectors/locale';
import { Container, NoHistoryMessage, playerHistoryContainerClassName } from './style';
import config from '../../../../config';

const requestHistory = ({
  isDrawerOpen: wasDrawerOpen
}, {
  requestPlayerHistory,
  isDrawerOpen
}) => {
  !wasDrawerOpen && isDrawerOpen && requestPlayerHistory();
};

const isHandheld = bowser.mobile || bowser.tablet;

class PlayerHistoryWidget extends Component {
  componentDidMount() {
    requestHistory({}, this.props);
  }

  componentDidUpdate(prevProps) {
    requestHistory(prevProps, this.props);
  }

  render() {
    const {
      history,
      daysLocale,
      monthsLocale,
      uiLocale,
      requestRoundDetails,
      isDrawerOpen
    } = this.props;
    return /*#__PURE__*/React.createElement(IntlProvider, {
      keys: {
        id: 'general.id',
        bet: 'general.bet',
        stake: 'backandlay.stake',
        liability: 'backandlay.liability',
        odds: 'backandlay.odds',
        sidebets: 'general.sidebets',
        win: 'general.win',
        winner: 'general.winner',
        dealer: 'general.dealer',
        roundId: 'general.round_id',
        accountHistory: 'general.account_history',
        previousGame: 'general.previous_game',
        nextGame: 'general.next_game',
        gameStart: 'general.game_start',
        gameEnd: 'general.game_end',
        balanceBeforeRound: 'general.balance_before_round',
        balanceAfterRound: 'general.balance_after_round',
        roundsPlayed: 'general.played_rounds',
        betType: 'general.bet_type',
        total: 'general.total',
        totalBet: 'general.total_bet',
        totalWin: 'general.total_win',
        noHistoryMessage: 'general.no_history_message',
        noRoundDetailsMessage: 'general.no_round_details_message',
        numberOfDays: 'general.last_180_days',
        doubleLabel: 'games_ui.double',
        showMore: 'general.show_more'
      }
    }, ({
      noHistoryMessage,
      ...labels
    }) => isEmpty(history) ? null : !isEmpty(history.days) ? /*#__PURE__*/React.createElement(Container, {
      className: cx({
        [playerHistoryContainerClassName]: isHandheld
      })
    }, /*#__PURE__*/React.createElement(PlayerHistory, _extends({
      history,
      labels: { ...labels,
        ...daysLocale,
        ...monthsLocale,
        ...uiLocale
      },
      onEntryClick: requestRoundDetails,
      isDrawerOpen
    }, config.props.PlayerHistory))) : /*#__PURE__*/React.createElement(NoHistoryMessage, null, noHistoryMessage));
  }

}

PlayerHistoryWidget.propTypes = {
  requestPlayerHistory: func,
  requestRoundDetails: func,
  history: object,
  details: object,
  daysLocale: object,
  uiLocale: object,
  monthsLocale: object,
  isDrawerOpen: bool
};
PlayerHistoryWidget.defaultProps = {
  requestPlayerHistory: () => {},
  requestRoundDetails: () => {},
  history: {}
};

const mapStateToProps = state => ({
  history: state.history,
  daysLocale: daysLocaleSelector(state),
  monthsLocale: monthsLocaleSelector(state),
  uiLocale: uiLocaleSelector(state)
});

const {
  playerHistory,
  roundDetails
} = playerHistoryActions;
const mapDispatchToProps = {
  requestPlayerHistory: playerHistory.request,
  requestRoundDetails: roundDetails.request
};
export default connect(mapStateToProps, mapDispatchToProps)(PlayerHistoryWidget);