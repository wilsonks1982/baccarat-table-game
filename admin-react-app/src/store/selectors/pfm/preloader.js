import { createSelector } from "reselect";

import { roundIdSelector, skinSelector, definitionsSelector, preloaderSelector, gameSelector } from '.';

export var preloaderConfigSelector = createSelector(
    definitionsSelector,
    preloaderSelector,
    skinSelector,
    gameSelector, function (definitions, preloader, skin, game) {
        const { REACT_APP_API_ORIGIN = `http://${window.location.host}` } = window
        var iconUrl = "".concat(`${REACT_APP_API_ORIGIN}/assets/CustomAssets/`).concat(preloader.preloaderIconUrl);
        var poweredByUrl = "".concat(`${REACT_APP_API_ORIGIN}/assets/CustomAssets/`).concat(preloader.poweredByIconUrl);
        var bgUrl = "".concat(`${REACT_APP_API_ORIGIN}/assets/CustomAssets/`).concat(preloader.preloaderBackgroundUrl);

        return {
            image: bgUrl,
            poweredBy: {
                label: preloader.poweredBy,
                logo: poweredByUrl
            },
            ...{
                logo: iconUrl,
                background: skin.mainColor,
                textColor: skin.mainTextColor,
                gameName: game.name
            }
        }
    });

export var isLoadedSelector = createSelector(roundIdSelector, function (u) { return !!u; });
