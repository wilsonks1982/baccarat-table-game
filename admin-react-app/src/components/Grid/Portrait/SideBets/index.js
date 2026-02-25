import React, { lazy, Suspense, useRef, } from 'react';
import { array, bool, } from 'prop-types';

import { BET_TYPES, } from '../../../../constants';

const disabledBetsConfig = [ BET_TYPES.EITHER_PAIR, BET_TYPES.PERFECT_PAIR, BET_TYPES.BIG, BET_TYPES.SMALL, ];

// eslint-disable-next-line react/prop-types
function Sidebet({ id, disabledSmallAndBig, disabledPerfectPairAndEitherPair, ...props }) {
  const Ref = useRef(lazy(() => import(`./${id}`)));

  return (
    <Suspense fallback={null}>
      <Ref.current
        {...props}
        {...(disabledBetsConfig.includes(id) && { disabledSmallAndBig, disabledPerfectPairAndEitherPair, })}
      />
    </Suspense>
  );
}

export default function SideBets({ sideBets, ...props }) {
  return (
    <g id="side-bets">
      {sideBets.map(
        ({ id, disabledSmallAndBig = false, disabledPerfectPairAndEitherPair = false, ...additionalProps }) => (
          <Sidebet
            key={id}
            id={id}
            {...additionalProps}
            {...props}
            disabledSmallAndBig={disabledSmallAndBig}
            disabledPerfectPairAndEitherPair={disabledPerfectPairAndEitherPair}
          />
        )
      )}
    </g>
  );
}

SideBets.propTypes = {
  sideBets: array,
  disabledPerfectPairAndEitherPair: bool,
  disabledSmallAndBig: bool,
};
