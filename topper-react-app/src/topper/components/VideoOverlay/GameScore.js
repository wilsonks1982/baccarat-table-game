import { bool, number, object, } from 'prop-types';
import React from 'react';
import { cx, } from '@emotion/css';
import { Score, hiddenClassName, } from './style';

const GameScore = ({
  value = 0,
  scoreConfig: { x = 0.1, y = -0.5, },
  hide = false,
  ...rest
}) => (
  <Score
    style={{
      top: `${y * 100}%`,
      left: `${x * 100}%`,
    }}
    className={cx({ [hiddenClassName]: hide, })}
    {...rest}
  >
    <span>
      {value}
    </span>
  </Score>
);

GameScore.propTypes = {
  value: number,
  scoreConfig: object,
  hide: bool,
};

export default GameScore;
