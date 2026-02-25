import React, { lazy, Suspense } from 'react';
import { applySpec, path } from 'ramda';
import { connect } from 'react-redux';

import * as test from '../../store/constants/test';

const GameEngineInterface = lazy(function () {
    return import('./tests/GameEngineInterface');
});

const InitializePlayer = lazy(function () {
    return import('./tests/upward/InitializePlayer');
});

const InitialData = lazy(function () {
    return import('./tests/downward/InitialData');
});

const CurrentBalance = lazy(function () {
    return import('./tests/downward/CurrentBalance');
});

const PlaceYourBets = lazy(function () {
    return import('./tests/downward/PlaceYourBets');
});

const Card = lazy(function () {
    return import('./tests/downward/Card');
});

const CancelLastCard = lazy(function () {
    return import('./tests/downward/CancelLastCard');
});

const GameResult = lazy(function () {
    return import('./tests/downward/GameResult');
});

const Shuffle = lazy(function () {
    return import('./tests/downward/Shuffle');
});

const NoMoreBets = lazy(function () {
    return import('./tests/downward/NoMoreBets');
});

const TESTS_MAP = {
    [test.GAME_ENGINE_INTERFACE]: GameEngineInterface,
    [test.INITIALIZE_PLAYER]: InitializePlayer,
    [test.INITIAL_DATA]: InitialData,
    [test.CURRENT_BALANCE]: CurrentBalance,
    [test.PLACE_YOUR_BETS]: PlaceYourBets,
    [test.CARD]: Card,
    [test.CANCEL_LAST_CARD]: CancelLastCard,
    [test.GAME_RESULT]: GameResult,
    [test.SHUFFLE]: Shuffle,
    [test.NO_MORE_BETS]: NoMoreBets,
}

const TestSuit = function TestSuit({
    isOpen = false,
    page = {},
}) {

    const name = page.name;
    if (!name) return null;
    if (!isOpen) return null;

    const Test = TESTS_MAP[name];

    if (!Test) return null;

    return (
        <Suspense fallback={null}>
            <Test />
        </Suspense>
    )
};

export default connect(applySpec({
    isOpen: path(['test', 'open']),
    page: path(['test', 'page']),
}))(TestSuit);
