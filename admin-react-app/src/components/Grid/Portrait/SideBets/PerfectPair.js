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

function getPropsBySmallAndBig(disabled) {
  if (disabled) {
    return {
      path: {
        d: 'M8,0 L181.2165051,0 L181.2165051,30 L8,30 C3.581722,30 5.41083001e-16,26.418278 0,22 L0,8 C-5.41083001e-16,3.581722 3.581722,-7.65539184e-17 8,-8.8817842e-16 Z',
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
    path: {
      d: 'M8,0 L91.2165051,0 L91.2165051,30 L8,30 C3.581722,30 5.41083001e-16,26.418278 0,22 L0,8 C-5.41083001e-16,3.581722 3.581722,-7.65539184e-17 8,-8.8817842e-16 Z',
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
const PerfectPair = ({ locales, placeBet, disabledSmallAndBig, disabledPerfectPairAndEitherPair, disabledPlayerPairAndBankerPair, ...rest }) => {
  const { path, label, chip, } = useMemo(() => getPropsBySmallAndBig(disabledSmallAndBig), [ disabledSmallAndBig, ]);

  return (
    <g id="bet-perfect-pair" onClick={() => !disabledPerfectPairAndEitherPair && placeBet(BET_TYPES.PERFECT_PAIR)} {...rest}>
      <path
        className="highlight"
        stroke={BOARD_COLORS.SIDEBETS}
        fillOpacity="0.65"
        fill={BOARD_COLORS.SIDEBETS}
        {...path}
      />
      <BetLabel className={cx(sideBetsLabelClassName, portraitSideBets)} {...label}>
        {locales.perfectPair}
        <br />
        {PAYOUTS[BET_TYPES.PERFECT_PAIR]}
        :1
      </BetLabel>
      <Chip betType={BET_TYPES.PERFECT_PAIR} {...chip} />
    </g>
  );
};

PerfectPair.propTypes = {
  label: string,
  placeBet: func,
  locales: object,
  disabledSmallAndBig: bool,
  disabledPerfectPairAndEitherPair: bool,
  disabledPlayerPairAndBankerPair: bool,
};

export default PerfectPair;
