import React from "react";
import Card from "../Card";

import { 
    Balance,
    BalanceAmount,
    BalanceMirror,
    BigBet,
    BigBetMirror,
    Card1,
    Card2,
    CurrentBet,
    CurrentBetAmount,
    CurrentBetContainer,
    CurrentBetContainerMirror,
    Dealer,
    DealerMirror,
    HandContainer,
    HandContainerMirror,
    PlayerHeader,
    PlayerNameStr,
    SmallBet,
    SmallBetMirror,
    Status,
    StatusMirror,
    StatusStr,
    Turn,
    TurnMirror,
  } from "./style";


function Seat({
  name = "Sample",
  isTurn = false,
  gameStatus = "ready",
  isDealer = false,
  cards = ["xx", "xx"],
  bets = [0, 0, 0, 0],
  actions = [false, false, false, false, false],
  balance = 0,
  isRight = false,
  isSmallBet = false,
  isBigBet = false,
}) {
  return (
    <React.Fragment>
      {/* {uid2Header.get(uid)} */}
      <PlayerHeader><PlayerNameStr>{name}</PlayerNameStr></PlayerHeader>
      {isDealer ? isRight ? <DealerMirror /> : <Dealer /> : null}
      {isSmallBet ? isRight ? <SmallBetMirror /> : <SmallBet /> : null}
      {isBigBet ? isRight ? <BigBetMirror /> : <BigBet /> : null}
      {isTurn ?  isRight ? <TurnMirror /> : <Turn /> : null}
      {isRight ? <BalanceMirror><BalanceAmount>₹{balance}</BalanceAmount></BalanceMirror> : <Balance><BalanceAmount>₹{balance}</BalanceAmount></Balance>}
      {isRight ? <CurrentBetContainerMirror><CurrentBetAmount>₹{bets[0] || 0}</CurrentBetAmount></CurrentBetContainerMirror> : <CurrentBetContainer> <CurrentBetAmount>₹{bets[0] || 0}</CurrentBetAmount></CurrentBetContainer>}
      {isRight ? <StatusMirror> <StatusStr  gameStatus={gameStatus.toUpperCase()}>{gameStatus.toUpperCase()}</StatusStr> </StatusMirror> : <Status> <StatusStr gameStatus={gameStatus.toUpperCase()}>{gameStatus.toUpperCase()}</StatusStr> </Status>}
      {
        isRight ?
        <HandContainerMirror>     
            {cards ? cards.length > 0 ? cards[0] == "xx" ? <Card1></Card1> :<Card name={cards[0]} top={"0px"} left={"4px"}/> :null : null}
            {cards ? cards.length > 1 ?  cards[1] == "xx" ? <Card2></Card2> :<Card name={cards[1]} top={"0px"} left={"88px"}/> :null : null}
        </HandContainerMirror> :
        <HandContainer>
            {cards ? cards.length > 0 ? cards[0] == "xx" ? <Card1></Card1> :<Card name={cards[0]} top={"0px"} left={"4px"}/>: null : null}
            {cards ? cards.length > 1 ? cards[1] == "xx" ? <Card2></Card2> :<Card name={cards[1]} top={"0px"} left={"88px"}/> :null : null}
        </HandContainer> 
      }
    </React.Fragment>
  );
}

export default Seat;
