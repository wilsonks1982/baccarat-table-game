import React, { useEffect, useState, } from "react";
import { connect } from "react-redux";
import { applySpec } from "ramda";
import { NavLink } from "react-router-dom";
import { useBoolean, useDisclosure, useToast } from "@chakra-ui/react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
} from '@chakra-ui/react'

import { 
  Button, 
  Wrap, 
  WrapItem 
} from '@chakra-ui/react'

import * as style from "./style"
import {
  adminConfigSelector,
  adminTableNameSelector,
  roundIdSelector,
  roundStatusSelector,
  tableSelector,
} from "../../store/selectors";

import { useAppState, } from "../../hooks";
import { cardsSelector, } from "../../store/selectors/cards";

import { PLAYER_HAND, BANKER_HAND, BANKER, PLAYER, } from '../../constants/strings';
import CardsHand from "../../components/CardsHand";
import { tableActions } from "../../store/actions";

import {
  handleOnClickClearShoeImg,
  handleOnClickInfoImg,
  handleOnClickStartBtnImg,
  handleOnClickResetBtnImg
} from "./utils"

import { UpdateDrawer } from "./components/drawers/updateDrawer.js";
import { BetDetails } from "./components/drawers/betDetails.js";
import { cx } from "@emotion/css";
import { useGameResult } from "../../hooks/pfm/useGameResult";
import { useGameStatus } from "../../hooks/pfm/useGameStatus";
import { GAME_RESULT, PLACE_YOUR_BETS } from "../../constants";


const getPlayerData = (gameResult) => {
  const { isNaturalHand, } = gameResult;
  const isPlayerPair = gameResult.isPlayerPair ;
  const isBankerPair = gameResult.isBankerPair;
  const isBankerNatural = (isNaturalHand && gameResult.WinningHand === BANKER);
  const isPlayerNatural = (isNaturalHand && gameResult.WinningHand === PLAYER);

  return [
    isPlayerPair,
    isBankerPair,
    isBankerNatural,
    isPlayerNatural,
  ];
};

function TablePage({
  roundId,
  roundStatus,
  table,
  updateTable,
  adminConfig,
}) {

  /* To Manually Update the Table */
  const { isOpen: isUpdateDrawerOpen, onOpen: onUpdateDrawerOpen, onClose: onUpdateDrawerClose } = useDisclosure()

  /* To Change Bet Limits Details of the Table */
  const { isOpen: isBetLimtsDrawerOpen, onOpen: onBetLimtsDrawerOpen, onClose: onBetLimtsDrawerClose } = useDisclosure()

  const toast = useToast()
  const [infoFlag, setInfoFlag] = useBoolean()
  const [clearShoeFlag, setClearShoeFlag] = useState(false);
  const clearShoeCancelRef = React.useRef()

  const dialogFuncMap = {
    'clearShoe': setClearShoeFlag,
  }
  const onOpen = (name) => {
    dialogFuncMap[`${name}`](true);
  }

  const onHide = (name) => {
    dialogFuncMap[`${name}`](false);
  }

  const onClearShoeConfirmSubmit = (e) => {
    handleOnClickClearShoeImg(e, { updateTable, toast })
    setClearShoeFlag(false); 
  }

  const gameResult = useGameResult();
  const gameStatus = useGameStatus();

  const [
    isPlayerPair,
    isBankerPair,
    isBankerNatural,
    isPlayerNatural,
  ] = getPlayerData(gameResult);

  const [{ cards: { banker, player }, },] = useAppState(applySpec({
    cards: cardsSelector,
  }));


  useEffect(() => {
  }, [table]);




  return (
    <style.Container>
      
      <style.GameName></style.GameName>
      {/* <style.DealerGold></style.DealerGold> */}

      <style.StatusTitle>{roundStatus.replaceAll("_", " ")}</style.StatusTitle>

      <UpdateDrawer 
        adminConfig={adminConfig}
        roundId={roundId} 
        gameStatus={gameStatus} 
        isOpen={isUpdateDrawerOpen} 
        onClose={onUpdateDrawerClose} 
        updateTable={updateTable} 
        toast={toast} 
      />

      <BetDetails
        adminConfig={adminConfig}
        isOpen={isBetLimtsDrawerOpen} 
        onClose={onBetLimtsDrawerClose}
        updateTable={updateTable} 
        toast={toast} 
      />

      <style.BankerImg />
      <style.PlayerImg />

      <style.BetDetailBtnImg onClick={onBetLimtsDrawerOpen} />
      <style.UpdateBtnImg onClick={onUpdateDrawerOpen} />

      {/* Clear Shoe Button  
           - On Press An Alert dialog open to confirm the action 
      */}
      <style.ClearShoeBtnImg onClick={(e) => setClearShoeFlag(true)} />
      <AlertDialog
        isOpen={clearShoeFlag}
        leastDestructiveRef={clearShoeCancelRef}
        onClose={() => setClearShoeFlag(false)}
        motionPreset='scale'
        isCentered
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize='lg' fontWeight='bold'>
              Clear Shoe Approval
            </AlertDialogHeader>

            <AlertDialogBody>
              Are you sure? You can't undo this action afterwards.
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={clearShoeCancelRef} onClick={() => setClearShoeFlag(false)}>
                Cancel
              </Button>
              <Button colorScheme='red' onClick={(e) => onClearShoeConfirmSubmit(e)} ml={3}>
                Approve
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>

      <style.InfoBtnImg onClick={(e) => handleOnClickInfoImg(e, { updateTable, infoFlag, setInfoFlag, toast })} />

      {gameStatus != PLACE_YOUR_BETS && <style.ResetBtnOffImg onClick={(e) => handleOnClickResetBtnImg(e, { updateTable, toast })} />}
      {gameStatus == PLACE_YOUR_BETS && <style.StartBtnOffImg onClick={(e) => handleOnClickStartBtnImg(e, { updateTable, toast })} />}
      {gameStatus == PLACE_YOUR_BETS && <style.ResetBtnImg  />}
      {gameStatus != PLACE_YOUR_BETS && <style.StartBtnImg  />}

      <style.BankerHandsContainer data-name="banker-hand-container">
        <style.BankerHandsHandsFlex data-name="banker-hand-flex-box">
        <CardsHand hand={BANKER_HAND} x={162} updateTable={updateTable} />
          <div className={cx(style.bankerBackground, {[style.bankerPulseAnimation] : gameStatus === GAME_RESULT && gameResult.WinningHand ==  BANKER})}>
            <span>
              {"BANKER"}
              &nbsp;&nbsp;&nbsp;
              {banker.totalValue}
            </span>
          </div>

        </style.BankerHandsHandsFlex>
      </style.BankerHandsContainer>


      <style.PlayerHandsContainer data-name="player-hand-container">
        <style.PlayerHandsHandsFlex data-name="player-hand-flex-box">
        <CardsHand hand={PLAYER_HAND} x={162} updateTable={updateTable} />
          <div className={cx(style.playerBackground, {[style.playerPulseAnimation] : gameStatus === GAME_RESULT && gameResult.WinningHand ==  PLAYER} )}>
            <span>
              {player.totalValue}
              &nbsp;&nbsp;&nbsp;
              {"PLAYER"}
            </span>
          </div>
          
        </style.PlayerHandsHandsFlex>
      </style.PlayerHandsContainer>




    </style.Container>

  );
}

const mapStateToProps = applySpec({
  table: tableSelector,
  roundId: roundIdSelector,
  roundStatus: roundStatusSelector,
  adminConfig: adminConfigSelector,
});
const mapDispatchToProps = {
  updateTable: tableActions.table.update,
};
export default connect(mapStateToProps, mapDispatchToProps)(TablePage);
