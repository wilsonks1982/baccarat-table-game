import React, { Component, Suspense, useEffect, useState } from 'react';
import { connect } from "react-redux";
import { Route } from 'react-router-dom';
import classNames from 'classnames';

import { path, applySpec } from "ramda";

import {
    socketActions,
    configActions
} from './store/actions'

import NotFound from './pages/NotFound'
import TablePage from './pages/TablePage/index';
import PlayerPagePortrait from './pages/PlayerPagePortrait';

import BankingPage from './pages/management-pages/BankingPage';
import UserManagementPage from './pages/management-pages/UserManagementPage';

import ReportsBankingPage from './pages/reports-pages/ReportsBankingPage'

import ServerLogsPage from './pages/logs-pages/ServerLogsPage'
import Transactions from './pages/management-pages/Transactions';
import AppTopbarFn from './AppTopbarFn';
import GameSettings from './pages/management-pages/GameSettings';
import Game from './pages/Game';

import { errorSelector } from "./store/selectors/pfm/error";

const App = ({
    error = {}, 
    preloaderConfig, 
    configRequest
}) => {

    const layoutClassName = classNames('layout-wrapper');
    const [loadGame, setLoadGame] = useState(false);

    //== component mounted ? then send config request
    useEffect(() => {
        configRequest();
    }, [])

    //preloadedConfig is loaded ? then do loadGame = true
    useEffect(() => {
        if (!error.code && preloaderConfig) {
          setLoadGame(true);
        }
    }, [error.code, preloaderConfig]);

    return error && error.code ? null : loadGame ? (
        <div className={layoutClassName} >

            <AppTopbarFn />

            <div className="layout-main">
                <Route path="/" exact render={() => (<Suspense fallback=""><TablePage></TablePage></Suspense>)} />

                <Route path="/cashier" exact render={() => (<BankingPage></BankingPage>)} />
                <Route path="/transactions" exact render={() => (<Transactions></Transactions>)} />

                <Route path="/operations" exact render={() => (<NotFound></NotFound>)} />
                <Route path="/operations/player" exact render={() => (<UserManagementPage ></UserManagementPage>)} />
                <Route path="/operations/games" exact render={() => (<GameSettings></GameSettings>)} />

                {/* <Route path="/reports/finance" render={() => (<ReportsBankingPage></ReportsBankingPage>)} /> */}
                {/* <Route path="/logs/server" render={() => (<ServerLogsPage></ServerLogsPage>)} /> */}
            </div>
        </div>
    ) : null;
}


const mapStateToProps = applySpec({
    preloaderConfig: path(["config", "preloader"]),
    error: errorSelector ,
});

const mapDispatchToProps = {
    configRequest: configActions.config.request,
};

export default connect(mapStateToProps, mapDispatchToProps)(App);