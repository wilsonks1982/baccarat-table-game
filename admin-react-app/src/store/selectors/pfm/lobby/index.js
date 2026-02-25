/* eslint-disable eqeqeq */
import { createSelector } from "reselect";
import {
  compose,
  find,
  isEmpty,
  isNil,
  pickBy,
  propOr,
  prop,
  reject,
  map,
} from "ramda";
import {
  filtersSelector,
  gameNameSelector,
  generalConfigSelector,
  tableIdSelector,
  currentLanguageSelector,
} from "../index";
import { gamesLocaleSelector } from "../locale";
import { sortGroupTables } from "./utils";
// import { GROUP_TABLES_CUSTOM_SORTING } from "../../../constants/minilobby";
export const GROUP_TABLES_CUSTOM_SORTING = {
  /** Custom sorting to be applied to blackjack and american blackjack tables when BO's sort_bj_category is configured */
  BJ_BY_SEATS: 'sortBjCategory'
};

export const lobbySelector = (state) => state.lobby;
export const lobbyLoadingSelector = createSelector(
  lobbySelector,
  (lobby) => lobby.loading
);
export const lobbyOpenSelector = createSelector(
  lobbySelector,
  (lobby) => lobby.open
);
export const lobbyTitleSelector = createSelector(
  gamesLocaleSelector,
  gameNameSelector,
  (gamesLocale, gameName) => gamesLocale[gameName]
);
export const lobbyAllTablesSelector = createSelector(lobbySelector, (lobby) =>
  propOr({}, "tables", lobby)
);
export const lobbyAuthTablesSelector = createSelector(lobbySelector, (lobby) =>
  propOr({}, "authTables", lobby)
);
export const lobbyAuthGroupsSelector = createSelector(lobbySelector, (lobby) =>
  propOr({}, "authGroups", lobby)
);
export const lobbyAllActiveTablesSelector = createSelector(
  tableIdSelector,
  lobbyAllTablesSelector,
  (currentTableId, allTables) =>
    Object.values(allTables).reduce((acc, game) => {
      if (isNil(game) || isNil(game.tables) || isEmpty(game.tables)) return acc; // don't pick current game table or closed tables

      const gameTables = pickBy(
        (table, key) => +key !== currentTableId && table.active,
        game.tables
      );
      return { ...acc, ...gameTables };
    }, {})
);
export const currentTableGroupSelector = createSelector(
  tableIdSelector,
  lobbyAuthGroupsSelector,
  (activeTableId, authGroups) =>
    find((group) => group.tables.includes(activeTableId))(
      Object.values(authGroups)
    )
);
export const lobbyCustomSortingConfigsSelector = createSelector(
  filtersSelector,
  (filters) =>
    map(
      (customSort) => JSON.parse(propOr("{}", customSort, filters)),
      GROUP_TABLES_CUSTOM_SORTING
    )
);
export const lobbyTablesSortingTypeConfigSelector = createSelector(
  filtersSelector,
  (filters) => filters.tablesSortingType
);
export const lobbyGameGroupsConfigSelector = createSelector(
  filtersSelector,
  compose(
    (gameGroups) =>
      Object.values(gameGroups).reduce((acc, group) => {
        acc[group.id] = group;
        return acc;
      }, {}),
    propOr({}, "gameGroups")
  )
);
export const lobbyGamesGroupsSelector = createSelector(
  lobbyAuthGroupsSelector,
  lobbyAllActiveTablesSelector,
  lobbyGameGroupsConfigSelector,
  lobbyCustomSortingConfigsSelector,
  lobbyTablesSortingTypeConfigSelector,
  currentLanguageSelector,
  (
    authGroups,
    activeTables,
    gameGroupsConfig,
    customSortingConfigs,
    tablesSortingTypeConfig,
    language
  ) => {
    const groupsWithActiveTables = Object.values(authGroups).reduce(
      (accGroups, group) => {
        // avoid empty groups
        if (isEmpty(group.tables || {})) return accGroups; // take only group's live tables

        const groupLiveTables = reject(
          isNil,
          map((tableId) => activeTables[tableId], group.tables)
        );
        if (isEmpty(groupLiveTables)) return accGroups;
        accGroups[group.id] = {
          id: group.id,
          title: group.locale,
          tables: sortGroupTables({
            groupId: group.id,
            groupLiveTables,
            groupConfig: gameGroupsConfig[group.id],
            customSortingConfigs,
            tablesSortingTypeConfig,
            language: language.code,
          }),
        };
        return accGroups;
      },
      {}
    );
    return groupsWithActiveTables;
  }
);
export const lobbyOpenTableMethod = createSelector(
  generalConfigSelector,
  prop("openTableMethod")
);
