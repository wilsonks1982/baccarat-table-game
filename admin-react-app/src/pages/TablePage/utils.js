import React from "react";
import { Box } from "@chakra-ui/react";

const getCardSuitFormat = (suit) => {
  let formattedSuit = 'c'
  switch (suit) {
      case 'Clubs':
          formattedSuit = 'c'; break;
      case 'Diamonds':
          formattedSuit = 'd'; break;
      case 'Hearts':
          formattedSuit = 'h'; break;
      case 'Spades':
          formattedSuit = 's'; break;
      default:
          formattedSuit = 'c'
  }

  return formattedSuit

}

const getCardRankFormat = (rank) => {
  let formattedRank = '2'
  switch (rank) {
      case '10':
          formattedRank = 't'; break;
      case 'J':
          formattedRank = 'j'; break;
      case 'Q':
          formattedRank = 'q'; break;
      case 'K':
          formattedRank = 'k'; break;
      case 'A':
          formattedRank = 'a'; break;
      default:
          formattedRank = rank;//Anything other than 10,J,Q,K,A 

  }

  return formattedRank

}

export const handleOnClickSendResult = (e, props) => {

  const {updateTable, toast, winner, pairStatus, naturalStatus, roundId, handValue, playerHandValue, bankerHandValue } = props

  const isPlayerPair = (pairStatus == 'Player Pair') || (pairStatus == 'Both Pair')
  const isBankerPair = (pairStatus == 'Banker Pair') || (pairStatus == 'Both Pair')
  const isNaturalHand =  (naturalStatus == 'Natural')
  const isSuitedTie = false
  const BankerCards = []
  const PlayerCards = [] 
  const CardHandValue = (winner == "Player") ? +playerHandValue : +bankerHandValue //0 - 9
  const WinningHand = winner


  e.preventDefault();
    updateTable({
      MessageType: "GAME_RESULT",
      winResult: {
        roundId: roundId,
        isPlayerPair: isPlayerPair,
        isBankerPair: isBankerPair,
        isNaturalHand: isNaturalHand,
        isSuitedTie: isSuitedTie,
        BankerCards: BankerCards,
        PlayerCards: PlayerCards,
        playerHandValue: +playerHandValue,
        bankerHandValue: +bankerHandValue,
        CardHandValue: CardHandValue,
        WinningHand: WinningHand
      }
    })

    toast({
      title: 'Message Sent.',
      duration: 1000,
      isClosable: true,
      position: 'top-right',
      render: () => (
        <Box color='white' p={1} bg='green.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
          Game Result.
        </Box>
      )
    })
}

export const handleOnClickSendCard = (e, props) => {

  const {updateTable, toast, suit, rank} = props

  e.preventDefault();


  const suitFormat = getCardSuitFormat(suit) 
  const rankFormat = getCardRankFormat(rank)

    updateTable({
      MessageType: "CARD_DRAWN",
      card: suitFormat + rankFormat 
    })

    toast({
      title: 'Message Sent.',
      duration: 1000,
      isClosable: true,
      position: 'top-right',
      render: () => (
        <Box color='white' p={1} bg='green.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
          {getCardSuitFormat(suit) + getCardRankFormat(rank)} Card Drawn.
        </Box>
      )
    })
}


export const handleOnClickResetBtnImg = (e, props) => {

    const {updateTable, toast} = props

    e.preventDefault();

      updateTable({
        MessageType: "RESET_GAME_COMMAND"
      })

      toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
          <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
            Reset Game.
          </Box>
        )
      })
  }

export const handleOnClickRemovePrevGame = (e, props) => {

    const {updateTable, toast} = props

      updateTable({
        MessageType: "REMOVE_PREV_RESULT_COMMAND"
      })

      toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
          <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
            Remove Prev Result Command Sent.
          </Box>
        )
      })
  }

export const handleOnClickRemoveAllResults = (e, props) => {

    const {updateTable, toast} = props

      updateTable({
        MessageType: "CLEAR_SHOE_COMMAND"
      })

      toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
          <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
            Remove All Results Command Sent.
          </Box>
        )
      })
  }

export const handleOnClickToggleAutoDraw = (e, props) => {

    const {updateTable, toast} = props

      updateTable({
        MessageType: "TOGGLE_AUTO_DRAW"
      })

      toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
          <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
            Toggle Auto Draw Command Sent.
          </Box>
        )
      })
  }

export const handleOnClickToggleAutoPlay = (e, props) => {

    const {updateTable, toast} = props

      updateTable({
        MessageType: "TOGGLE_AUTO_PLAY"
      })

      toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
          <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
            Toggle Auto Play Command Sent.
          </Box>
        )
      })
  }

  export const handleOnClickStartBtnImg = (e, props) => {

    const {updateTable, toast} = props

    e.preventDefault();

      updateTable({
        MessageType: "START_GAME_COMMAND"
      })

      toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
          <Box color='white' p={1} bg='green.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
            Start Game.
          </Box>
        )
      })
  }

  export const handleOnClickClearShoeImg = (e, props) => {

    const {updateTable, toast} = props


    e.preventDefault();

      updateTable({
        MessageType: "CLEAR_SHOE_COMMAND"
      })

      toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
          <Box color='white' p={1} bg='green.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
            Clear Shoe.
          </Box>
        )
      })
  }

  export const handleOnClickInfoImg = (e, props) => {

    const {updateTable, infoFlag, setInfoFlag, toast} = props

    e.preventDefault();

    if(infoFlag) {

      updateTable({
        MessageType: "INFO_TURN_OFF_COMMAND"
      })

      toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
          <Box color='white' p={1} bg='green.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
            Info Turn Off.
          </Box>
        )
      })
    } else {
      updateTable({
        MessageType: "INFO_TURN_ON_COMMAND"
      })

      toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
          <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
            Info Turn On.
          </Box>
        )
      })
    }

    setInfoFlag.toggle()

  }
