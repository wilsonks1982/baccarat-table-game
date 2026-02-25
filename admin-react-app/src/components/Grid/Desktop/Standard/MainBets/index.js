import React, { lazy, Suspense, useRef, } from 'react';
import { array, } from 'prop-types';

function getBetKey(betType) {
  return betType.substring(0, betType.lastIndexOf('Bet')) || betType;
}

// eslint-disable-next-line react/prop-types
function MainBet({ id, ...props }) {
  const Ref = useRef(lazy(() => import(`./${getBetKey(id)}`)));

  return (
    <Suspense fallback={null}>
      <Ref.current {...props} />
    </Suspense>
  );
}

export default function MainBets({ mainBets, ...props }) {
  return (
    <g id="main-bets">
      {mainBets.map((id) => <MainBet key={id} id={id} {...props} />)}
    </g>
  );
}

MainBets.propTypes = {
  mainBets: array,
};
