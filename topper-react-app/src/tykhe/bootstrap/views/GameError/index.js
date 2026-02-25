import React from 'react';
import { object, bool, func } from 'prop-types';
import { connect } from 'react-redux';
import { applySpec, compose, prop, path } from 'ramda';

import { Icon, createPortalComponent } from '../../../primitives/index';
import useIntl from "../../hooks/useIntl";

import menuActions from '../../store/actions/menu';
import analyticsActions from '../../store/actions/analytics';

import { widgetsSelector } from '../../store/selectors';

import bgImg from './assets/error_background.jpg';
// import warningIcon from '../../assets/icons/warning.svg';
// import maintenanceIcon from '../../assets/icons/maintenance.svg';

import { maintenanceIcon, warningIcon } from '../../../utils/helpers/icons'

import {
    Container,
    Message,
    Title,
    Description,
    Action,
    iconClassName,
    Link
} from './style';

var home = menuActions.home;
var analytics = analyticsActions.analytics;
var Portal = createPortalComponent('game-error-container');

const GameError = ({
    canGoHome,
    error,
    requestHome,
    pushAnalytics,
}) => {

    const { title, description, homeLabel, goBack, } = useIntl({
        keys: {
            title: error.title || "errors.title_".concat(error.code),
            description: error.description || "errors.desc_".concat(error.code),
            homeLabel: error.actionLabel || 'general.home',
            goBack: 'general.go_back'
        },
    });

    if (!error.code) return null;

    return (
        <Portal>
            <Container style={{ backgroundImage: `url(${bgImg})` }}>
                <Message>
                    <Icon
                        svg={error.code === 111 ? maintenanceIcon : warningIcon}
                        size={90}
                        className={iconClassName}
                        disabled={true}
                    />
                    <Title>{title}</Title>
                    <Description dangerouslySetInnerHTML={{ __html: description }} />
                </Message>
                {canGoHome ? <Action
                    onClick={() => {
                        console.log("home action clicked");
                        pushAnalytics({
                            error_id: error.code,
                            click_type: 'home'
                        });
                        requestHome();
                    }
                    }
                >{homeLabel}</Action>
                    : <Link
                        onClick={() => {
                            console.log("go back link clicked")
                            pushAnalytics({
                                error_id: error.code,
                                click_type: 'back'
                            });
                        }
                        }
                        href={"javascript:history.back()"}
                    >{goBack}</Link>
                }

            </Container>
        </Portal>
    )
}

GameError.propTypes = {
    canGoHome: bool,
    error: object,
    requestHome: func,
    pushAnalytics: func
};

GameError.defaultProps = {
    requestHome: function requestHome() { },
    pushAnalytics: function pushAnalytics() { },
    error: {}
};

const mapStateToProps = applySpec({
    canGoHome: compose(prop('home'), widgetsSelector)
});

const mapDispatchToProps = {
    requestHome: home.request,
    pushAnalytics: analytics.push
}

export default connect(mapStateToProps, mapDispatchToProps)(GameError)

