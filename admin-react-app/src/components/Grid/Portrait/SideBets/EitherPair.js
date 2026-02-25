/* eslint-disable max-len */
import React, { useMemo, } from 'react';
import { cx, } from '@emotion/css';
import {
  string, func, object, bool,
} from 'prop-types';

import { sideBetsLabelClassName, portraitSideBets, } from '../../style';
import { BOARD_COLORS, BET_TYPES, } from '../../../../constants';
import BetLabel from '../../components/BetLabel';
import Chip from '../../components/Chip';
import { UI_CONFIG, } from '../../../../uiConfig';

const { PAYOUTS, } = UI_CONFIG;

function getProps(disabled) {
  if (disabled) {
    return {
      g: {
        transform: 'translate(185.176083, 0)',
      },
      path: {
        d: 'M0,0 L173.7904137,0 C177.2086917,-8.11624501e-16 179.7904137,3.581722 179.7904137,8 L179.7904137,22 C179.7904137,26.418278 177.2086917,30 173.7904137,30 L0,30 L0,0 Z',
      },
      label: {
        width: 181,
        height: 30,
      },
      chip: {
        x: 76,
      },
    };
  }

  return {
    g: {
      transform: 'translate(276.176083, 0)',
    },
    path: {
      d: 'M0,0 L80.7904137,0 C85.2086917,-8.11624501e-16 88.7904137,3.581722 88.7904137,8 L88.7904137,22 C88.7904137,26.418278 85.2086917,30 80.7904137,30 L0,30 L0,0 Z',
    },
    label: {
      width: 92,
      height: 30,
    },
    chip: {
      x: 31,
    },
  };
}
/*
We need to add unused props to avoid following react warning:
index.js:1 Warning: React does not recognize the `disabledPlayerPairAndBankerPair` prop on a DOM element.
If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `disabledplayerpairandbankerpair` instead.
If you accidentally passed it from a parent component, remove it from the DOM element.
* */
const EitherPair = ({ locales, placeBet, disabledSmallAndBig, disabledPerfectPairAndEitherPair, disabledPlayerPairAndBankerPair, ...rest }) => {
  const { g, path, label, chip, } = useMemo(() => getProps(disabledSmallAndBig), [ disabledSmallAndBig, ]);

  return (
    <g
      id="bet-either-pair"
      onClick={() => !disabledPerfectPairAndEitherPair && placeBet(BET_TYPES.EITHER_PAIR)}
      {...rest}
      {...g}
    >
      <path
        className="highlight"
        stroke={BOARD_COLORS.SIDEBETS}
        fillOpacity="0.65"
        fill={BOARD_COLORS.SIDEBETS}
        {...path}
      />
      <BetLabel className={cx(sideBetsLabelClassName, portraitSideBets)} {...label}>
        {locales.eitherPair}
        <br />
        {PAYOUTS[BET_TYPES.EITHER_PAIR]}
        :1
      </BetLabel>
      <Chip betType={BET_TYPES.EITHER_PAIR} {...chip} />
    </g>
  );
};

EitherPair.propTypes = {
  label: string,
  placeBet: func,
  locales: object,
  disabledSmallAndBig: bool,
  disabledPlayerPairAndBankerPair: bool,
  disabledPerfectPairAndEitherPair: bool,
};

export default EitherPair;
