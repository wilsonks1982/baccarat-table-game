import { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { object, func, bool } from 'prop-types';
import { compose, applySpec, toLower } from 'ramda';
import { camelize } from 'humps';

import { useCounter } from '../hooks';
import { formatTime } from '../utils';
import { PLACE_YOUR_BETS, LAST_BETS, NO_MORE_BETS, DISCONNECTED, RECONNECTING, TABLE_CLOSED } from '../constants/socketMessages';
import { useIntl } from '../hooks';
import { roundSelector, showTimerSelector } from '../store/selectors';
import roundActions from '../store/actions/pfm/round';
const {
  round
} = roundActions;
const intlKeys = {
  disconnected: 'game_status.disconnected',
  gameResult: 'game_status.game_result',
  lastBets: 'game_status.last_bets',
  loading: 'game_status.loading',
  noMoreBets: 'game_status.no_more_bets',
  placeYourBets: 'game_status.place_your_bets',
  reconnecting: 'game_status.reconnecting',
  tableClosed: 'game_status.table_closed'
};
const FORMAT_DISPLAY_THRESHOLD = 60;
const SECONDS_TRESHOLD = 10;
const LAST_BETS_THRESHOLD = 5;
const COLOR_BY_STATUS = {
  [PLACE_YOUR_BETS]: '#b4de85',
  [LAST_BETS]: '#f45353',
  [DISCONNECTED]: '#f45353',
  [RECONNECTING]: '#f45353',
  [TABLE_CLOSED]: '#f45353',
  LOW_BALANCE: '#f45353'
};
const FORMATS = {
  MINUTES_AND_SECONDS: 'mm:ss',
  SECONDS: 'ss'
};

const roundToZero = ms => ms > 0 ? Math.floor : Math.ceil;

const parseMs = ms => ({
  hours: roundToZero(ms)(ms / 3600000 % 24),
  minutes: roundToZero(ms)(ms / 60000 % 60),
  seconds: roundToZero(ms)(ms / 1000 % 60)
});

const getColor = ({
  roundStatus,
  count,
  totalTime
}) => {
  const color = COLOR_BY_STATUS[roundStatus];

  switch (roundStatus) {
    case NO_MORE_BETS:
      return {
        color
      };

    case LAST_BETS:
      return {
        color
      };

    case PLACE_YOUR_BETS:
      {
        const THRESHOLD = Math.round((totalTime - LAST_BETS_THRESHOLD) * 0.3) + LAST_BETS_THRESHOLD;

        if (count <= THRESHOLD && count > LAST_BETS_THRESHOLD) {
          return {
            color: '#ffc86e'
          };
        }
      }

    /* eslint-disable no-fallthrough */

    default:
      return {
        progress: 'GREEN',
        color
      };
  }
};

const GameStatusProvider = props => {
  const {
    children,
    round: {
      totalTime,
      roundStatus,
      roundTime,
      timeLeft
    },
    setRound,
    showTimer
  } = props;
  const [duration, setDuration] = useState(timeLeft);
  const {
    count,
    restart
  } = useCounter({
    start: timeLeft || totalTime,
    step: 1,
    end: 0,
    delay: showTimer ? 1000 : null
  });
  const intl = useIntl({
    keys: intlKeys
  });

  if (Number.isNaN(count)) {
    restart(timeLeft || totalTime);
    setDuration(timeLeft || totalTime);
  }

  useEffect(() => {
    if (roundStatus === PLACE_YOUR_BETS && count <= 0) {
      restart(totalTime);
      setDuration(totalTime);
    }

    if (roundStatus === PLACE_YOUR_BETS && count > 0 && count <= LAST_BETS_THRESHOLD) {
      setRound({
        roundStatus: LAST_BETS
      });
    }
  }, [roundStatus, count, totalTime, restart, setRound]);
  const {
    color
  } = getColor({
    roundStatus,
    count,
    totalTime
  });
  const label = compose(camelize, toLower)(roundStatus);
  const format = count < FORMAT_DISPLAY_THRESHOLD ? FORMATS.SECONDS : FORMATS.MINUTES_AND_SECONDS;
  const time = parseMs(count * 1000);
  let timeDisplay = formatTime(format.toLowerCase(), time); // Don't show leading zeros below the treshold

  if (count < SECONDS_TRESHOLD) {
    timeDisplay = timeDisplay.replace('0', '');
  }

  return children({
    duration,
    roundStatus,
    roundTime,
    totalTime,
    timeLeft,
    label: intl[label],
    timeDisplay: count > 0 ? timeDisplay : '',
    count,
    color,
    scaleProgress: 1 - (totalTime - count) / totalTime,
    percentage: (totalTime - count) / totalTime * 100
  });
};

GameStatusProvider.propTypes = {
  round: object.isRequired,
  setRound: func,
  showTimer: bool
};
GameStatusProvider.defaultProps = {
  setRound: () => {},
  showTimer: false
};
const mapStateToProps = applySpec({
  round: roundSelector,
  showTimer: showTimerSelector
});
const mapDispatchToProps = {
  setRound: round.set
};
export default connect(mapStateToProps, mapDispatchToProps)(GameStatusProvider);