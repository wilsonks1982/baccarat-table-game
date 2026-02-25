/* eslint-disable max-len */
import React, { useMemo, } from 'react';
import { func, object, bool, } from 'prop-types';

import BetLabel from '../../components/BetLabel';
import Chip from '../../components/Chip';
import { BET_TYPES, BOARD_COLORS, } from '../../../../constants';
import { sideBetsLabelClassName, } from '../../style';
import { UI_CONFIG, } from '../../../../uiConfig';

const { PAYOUTS, } = UI_CONFIG;

function getProps(disabled) {
  if (disabled) {
    return {
      path: {
        d: 'M8,1 L273,1 L273,27 L8,27 C3.581722,27 5.41083001e-16,23.4182779 0,19 L0,9 C-5.41083001e-16,4.58172191 3.581722,1 8,1 Z',
      },
      label: {
        width: 275,
        height: 28,
      },
      chip: {
        x: 124,
        size: 28,
      },
    };
  }

  return {
    path: {
      d: 'M8,1 L134,1 L134,27 L8,27 C3.581722,27 5.41083001e-16,23.4182779 0,19 L0,9 C-5.41083001e-16,4.58172191 3.581722,1 8,1 Z',
    },
    label: {
      width: 136,
      height: 28,
    },
    chip: {
      x: 60,
      size: 28,
    },
  };
}
/*
We need to add unused props to avoid following react warning:
index.js:1 Warning: React does not recognize the `disabledPlayerPairAndBankerPair` prop on a DOM element.
If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `disabledplayerpairandbankerpair` instead.
If you accidentally passed it from a parent component, remove it from the DOM element.
* */
export default function PerfectPair({ placeBet, locales, disabledSmallAndBig, disabledPerfectPairAndEitherPair, disabledPlayerPairAndBankerPair, ...rest }) {
  const { path, label, chip, } = useMemo(() => getProps(disabledSmallAndBig), [ disabledSmallAndBig, ]);

  return (
    <g id="bet-perfect-pair" onClick={() => !disabledPerfectPairAndEitherPair && placeBet(BET_TYPES.PERFECT_PAIR)} {...rest}>
      <path
        className="highlight"
        stroke={BOARD_COLORS.SIDEBETS}
        fillOpacity="0.65"
        fill={BOARD_COLORS.SIDEBETS}
        fillRule="nonzero"
        {...path}
      />
      <BetLabel className={sideBetsLabelClassName} {...label}>
        {locales.perfectPair}
        {' '}
        {PAYOUTS[BET_TYPES.PERFECT_PAIR]}
        :1
      </BetLabel>
      <Chip id="perfect-pair-chip" betType={BET_TYPES.PERFECT_PAIR} {...chip} />
    </g>
  );
}

PerfectPair.propTypes = {
  placeBet: func,
  locales: object,
  disabledSmallAndBig: bool,
  disabledPerfectPairAndEitherPair: bool,
  disabledPlayerPairAndBankerPair: bool,
};
