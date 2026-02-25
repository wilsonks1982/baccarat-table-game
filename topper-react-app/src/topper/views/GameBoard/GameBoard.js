import React, { lazy } from "react";
import { bool, func, string, number } from "prop-types";

import { connect } from "react-redux";
import { cx } from "@emotion/css";
import {
  PLACE_YOUR_BETS,
  GAME_RESULT,
  LAST_BETS,
  NO_MORE_BETS,
} from "../../../tykhe/constants/es";
import { applySpec, isNil } from "ramda";
import { selectors, actions, useIntl, useGameStatus, useGameResult, useAppState, useAmount, } from "../../../tykhe/bootstrap";
import { Left, Center, Right } from "./sections";

import BigRoad from '../../../topper/components/BigRoad';
import BigEyeRoad from '../../../topper/components/BigEyeRoad';
import SmallRoad from '../../../topper/components/SmallRoad';
import CockroachRoad from '../../../topper/components/CockroachRoad';
import BeadRoad from '../../../topper/components/BeadRoad';
import RoadPreview from '../../../topper/components/RoadPreview';
import Stats from '../../../topper/components/Stats';
import Statistics from '../../../topper/components/Statistics';

import ResultDisplay from "../../components/ResultDisplay";
import BetLabel from '../../components/Grid/components/BetLabel';


import { Provider as PreviewProvider, } from '../../contexts/preview';
import { Provider as StatsProvider, } from '../../contexts/stats';
import { PLAYER, BANKER, TIE, PLAYER_HAND, BANKER_HAND, } from '../../constants/strings';

import { SimpleGrid, Box } from '@chakra-ui/react'

const { canPlaceBetsSelector, selectedChipSelector, betsSelector, chipsSelector, } = selectors;

const { soundActions, menuActions } = actions;


const gridLocaleKeys = {
  player: 'bets.player',
  tie: 'bets.tie',
  suitedTie: 'bets.suited_tie',
  banker: 'bets.banker',
  dragon: 'bets.dragon',
  tiger: 'bets.tiger',
  bowler: 'bets.bowler',
  batsman: 'bets.batsman',
  playerPair: 'bets.player_pair',
  bankerPair: 'bets.banker_pair',
  perfectPair: 'bets.perfect_pair_b',
  big: 'bets.big',
  small: 'bets.small',
  eitherPair: 'bets.either_pair',
  superSix: 'bets.super_six',
  dragonBonus: 'bets.dragon_bonus',
  playerNatural: 'bets.player_natural',
  bankerNatural: 'bets.banker_natural',
  totals1to4: 'bets.totals_1_to_4',
  totals5to6: 'bets.totals_5_to_6',
  totals7: 'bets.totals_7',
  totals8: 'bets.totals_8',
  totals9: 'bets.totals_9',
  winningTotalTooltip: 'baccarat_ui.winning_total_tooltip',
};

import {
  Container,
  StatusContainer,
  StatusTitle,
  BigRoadContainer,
  BigEyeRoadContainer,
  SmallAndCockroachRoadContainer,
  SmallRoadContainer,
  CockroachRoadContainer,
  BeadRoadContainer,
  RoadPreviewContainer,
  StatsContainer,
  StatisticsContainer,
  BigRoadBgContainer,
  BigEyeRoadBgContainer,
  SmallRoadBgContainer,
  CockroachRoadBgContainer,
  BeadRoadBgContainer,
  GameHeader,
  ContainerGoldenBorder,
  PlayerHandsContainer,
  BankerHandsContainer,
  mainBetsLabelClassName,
  BaccaratHandsContainer,
  BetGrid,
  playerBackground,
  bankerBackground,
  PlayerHandsHandsFlex,
  BankerHandsHandsFlex,
  MinContainer,
  MinAmountContainer,
  MaxContainer,
  MaxAmountContainer,
  TableNameContainer,
  TableNameStrContainer,
  TableLimitText,
  TableLimitsContainer,
  LogoContainerLeft,
  LogoContainerRight,
  LogoContainer
} from "./style";
import { adminTableLimitSelector, adminTableNameSelector, currentLimitsSelector, gameIdSelector, idleGameBoardSelector, roundStatusSelector, showInfoPaperSelector, tableNameSelector } from "../../../tykhe/bootstrap/store/selectors";
import { ResultMessageContainer } from "./style";
import CardsHand from "../../components/Grid/components/CardsHand";
import { cardsSelector } from "../../store/selectors/cards";
import { getMinMaxLimits } from "../../../tykhe/bootstrap/util/getMinMaxLimits";
import InfoPaper from "../../components/InfoPaper";
import TableLimts from "../../components/TableLimts";
import LogoClient from "../../components/LogoClient";

function GameBoard({
  adminTableLimit,
  adminTableName,
  gameId,
  tableName,
  inactive,
  roundStatus,
  winningNumber,
  playSound,
  limits
}) {
  const showResultMessage = roundStatus === GAME_RESULT

  const isDragonTiger = false;
  const isCricketWar = false;
  const playerKey = (isDragonTiger && 'dragon') || (isCricketWar && 'bowler') || 'player';
  const bankerKey = (isDragonTiger && 'tiger') || (isCricketWar && 'batsman') || 'banker';

  const locales = useIntl({
    keys: {
      [PLAYER]: `baccarat_ui.game_result_${playerKey}_win`,
      [BANKER]: `baccarat_ui.game_result_${bankerKey}_win`,
      [TIE]: 'baccarat_ui.game_result_tie',
      playerLabel: `baccarat_ui.${playerKey}_label`,
      bankerLabel: `baccarat_ui.${bankerKey}_label`,
    },
  });

  const [{ cards: { banker, player }, },] = useAppState(applySpec({
    cards: cardsSelector,
  }));

  // const { min: minBet, max: maxBet } = getMinMaxLimits({
  //   gameId,
  //   limits,
  // });

  const { Min_Bet: minBet, Max_Bet: maxBet } = adminTableLimit;

  const { minLimit, maxLimit } = useAmount({
    values: {
      minLimit: {
        value: minBet,
        type: "limit",
        showCurrencyCode: false,
      },
      maxLimit: {
        value: maxBet,
        type: "limit",
        showCurrencyCode: false,
      },
    },
  });

  return (
    <PreviewProvider>
      <StatsProvider>
        <Container data-name="game-board">
          <InfoPaper />

          <ContainerGoldenBorder data-name="golden-border" />
          <GameHeader data-name="game-header" />

          {/* <LogoContainerLeft>
            <LogoClient />
          </LogoContainerLeft>

          <LogoContainerRight>
            <LogoClient />
          </LogoContainerRight> */}

          <LogoContainer>
            <LogoClient />
          </LogoContainer>

          <TableLimitsContainer>
            <TableLimts />
          </TableLimitsContainer>

          <TableNameContainer>{adminTableName}</TableNameContainer>

          <BeadRoadBgContainer data-name="bead-road-bg">
            {Array.from({ length: 16 * 6 }, (v, i, k) => i).map((data, index) => { return <Box key={index} bg='#fff'></Box> })}
          </BeadRoadBgContainer>
          <BeadRoadContainer data-name="bead-road-box">
            <BeadRoad columns={16} />
          </BeadRoadContainer>

          <StatisticsContainer data-name="statistics-container">
            <Statistics />
          </StatisticsContainer> 

          <PlayerHandsContainer data-name="player-hand-container">
            <PlayerHandsHandsFlex data-name="player-hand-flex-box">
              <div className={playerBackground}>
                <span>
                  {"PLAYER"}
                  &nbsp;&nbsp;&nbsp;
                  {player.totalValue}
              </span>
              </div>
              <CardsHand hand={PLAYER_HAND} x={162} />
            </PlayerHandsHandsFlex>
          </PlayerHandsContainer>

          <BankerHandsContainer  data-name="banker-hand-container">
            <BankerHandsHandsFlex  data-name="banker-hand-flex-box">
              <div className={bankerBackground}>
                <span>
                  {banker.totalValue}
                  &nbsp;&nbsp;&nbsp;
                  {"BANKER"}
                </span>
              </div>
              <CardsHand hand={BANKER_HAND} x={162} />
            </BankerHandsHandsFlex>
          </BankerHandsContainer>  

          {/* <StatusContainer data-name="status-container">
            {roundStatus == PLACE_YOUR_BETS ? <StatusTitle>{"Place Your Bets"}</StatusTitle> : null}
            {roundStatus == NO_MORE_BETS ? <StatusTitle>{"No More Bets!"}</StatusTitle> : null}
          </StatusContainer> */}

          {/* <MinContainer></MinContainer>
          <MinAmountContainer><TableLimitText>{`${minLimit}`}</TableLimitText></MinAmountContainer>
          <MaxContainer></MaxContainer>
          <MaxAmountContainer><TableLimitText>{`${maxLimit}`}</TableLimitText></MaxAmountContainer>
          <TableNameContainer></TableNameContainer>
          <TableNameStrContainer><TableLimitText>{`${adminTableName}`}</TableLimitText></TableNameStrContainer>
 */}


          <BigRoadBgContainer data-name="big-road-bg">
            {Array.from({ length: 36 * 6 }, (v, i, k) => i).map((data, index) => { return <Box key={index} bg='#fff'></Box> })}
          </BigRoadBgContainer>
          <BigRoadContainer data-name="big-road-box">
            <BigRoad columns={36} zoomed={false} />
          </BigRoadContainer>

          <BigEyeRoadBgContainer data-name="bigeye-road-bg">
            {Array.from({ length: 24 * 6 }, (v, i, k) => i).map((data, index) => { return <Box key={index} bg='#fff'></Box> })}
          </BigEyeRoadBgContainer>
          <BigEyeRoadContainer data-name="bigeye-road-box">
            <BigEyeRoad columns={24} zoomed={false} />
          </BigEyeRoadContainer>

          <SmallRoadBgContainer data-name="small-road-bg">
            {Array.from({ length: 24 * 6 }, (v, i, k) => i).map((data, index) => { return <Box key={index} bg='#fff'></Box> })}
          </SmallRoadBgContainer>
          <SmallRoadContainer data-name="small-road-box">
            <SmallRoad columns={24} zoomed={false} />
          </SmallRoadContainer>

          <CockroachRoadBgContainer data-name="cockroach-road-bg">
            {Array.from({ length: 24 * 6 }, (v, i, k) => i).map((data, index) => { return <Box key={index} bg='#fff'></Box> })}
          </CockroachRoadBgContainer>
          <CockroachRoadContainer data-name="cockroach-road-box">
            <CockroachRoad columns={24} zoomed={false} />
          </CockroachRoadContainer>



          <RoadPreviewContainer>
            <RoadPreview />
          </RoadPreviewContainer> 
          {/* <StatsContainer>
            <Stats />
          </StatsContainer>  */}


          <ResultMessageContainer data-name="result-display-container">
            {showResultMessage ? <ResultDisplay /> : null}
          </ResultMessageContainer>





        </Container>
      </StatsProvider>
    </PreviewProvider>
  );
}

GameBoard.propTypes = {
  inactive: bool,
  roundStatus: string,
  winningNumber: number,
  playSound: func,
};

GameBoard.defaultProps = {
  playSound: () => { },
};

const mapStateToProps = applySpec({
  adminTableName: adminTableNameSelector,
  adminTableLimit: adminTableLimitSelector,
  gameId: gameIdSelector,
  tableName: tableNameSelector,
  inactive: idleGameBoardSelector,
  roundStatus: roundStatusSelector,
  limits: currentLimitsSelector,
});

const { sound } = soundActions;
const mapDispatchToProps = {
  playSound: sound.play,
};

export default connect(mapStateToProps, mapDispatchToProps)(GameBoard);
