/* eslint-disable max-len */
import React, { useMemo, } from 'react';
import { func, object, bool, } from 'prop-types';

import BetLabel from '../../components/BetLabel';
import Chip from '../../components/Chip';
import { BET_TYPES, BOARD_COLORS, } from '../../../../constants';
import { sideBetsLabelClassName, } from '../../style';
import { UI_CONFIG, } from '../../../../uiConfig';

const { PAYOUTS, } = UI_CONFIG;

function getPropsBySmallAndBig(disabled) {
  if (disabled) {
    return {
      path: {
        d: 'M277,0.927246 L542,0.927246 C546.418278,0.927246 550,4.508968 550,8.927246 L550,18.927246 C550,23.345524 546.418278,26.927246 542,26.927246 L277,26.927246 L277,0.927246 Z',
      },
      label: {
        width: 275,
        transform: 'translate(277, 0)',
        height: 28,
      },
      chip: {
        x: 400,
        size: 28,
      },
    };
  }

  return {
    path: {
      d: 'M415,0.927246 L542,0.927246 C546.418278,0.927246 550,4.508968 550,8.927246 L550,18.927246 C550,23.345524 546.418278,26.927246 542,26.927246 L415,26.927246 L415,0.927246 Z',
    },
    label: {
      width: 136,
      transform: 'translate(415, 0)',
      height: 28,
    },
    chip: {
      x: 471,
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
export default function EitherPair({ placeBet, locales, disabledSmallAndBig, disabledPerfectPairAndEitherPair, disabledPlayerPairAndBankerPair, ...rest }) {
  const { path, label, chip, } = useMemo(() => getPropsBySmallAndBig(disabledSmallAndBig), [ disabledSmallAndBig, ]);
  return (
    <g id="bet-either-pair" onClick={() => !disabledPerfectPairAndEitherPair && placeBet(BET_TYPES.EITHER_PAIR)} {...rest}>
      <path
        className="highlight"
        stroke={BOARD_COLORS.SIDEBETS}
        fillOpacity="0.65"
        fill={BOARD_COLORS.SIDEBETS}
        fillRule="nonzero"
        {...path}
      />
      <BetLabel className={sideBetsLabelClassName} {...label}>
        {locales.eitherPair}
        {' '}
        {PAYOUTS[BET_TYPES.EITHER_PAIR]}
        :1
      </BetLabel>
      <Chip id="either-pair-chip" betType={BET_TYPES.EITHER_PAIR} {...chip} />
    </g>
  );
}

EitherPair.propTypes = {
  placeBet: func,
  locales: object,
  disabledSmallAndBig: bool,
  disabledPerfectPairAndEitherPair: bool,
  disabledPlayerPairAndBankerPair: bool,
};
