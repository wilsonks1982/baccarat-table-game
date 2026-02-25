import { concat, of } from "rxjs";
import { actions as bootstrapActions, } from '../../../../tykhe/bootstrap/index';

const {
    socketActions: { socket, },
  } = bootstrapActions;



export default function sendInitialBalance(cardMessage, state) {

    let CurrentBalance = {
        "TableId": "601000",
        "timeStamp": "2022-04-26 07:20:35:813",
        "gameType": "3",
        "balance": 3639.97,
        "SessionCurrency": "USD",
        "destination": "player",
        "ClientId": "20000181|91205|601000",
        "RoundTripStartTime": 1650957635813,
        "roundId": 1,
        "MessageType": "CURRENT_BALANCE",
        "MessageID": "2021"
    }

    let PlaceYourBets = {
        "timeStamp": "2022-04-26 07:20:35:813",
        "TableId": "601000",
        "gameType": "Roulette",
        "destination": "player",
        "ClientId": "20000181|91205|601000",
        "RoundTripStartTime": 1650957635813,
        "TimerTimeLeft": 21,
        "TimerTime": 25,
        "roundId": 1,
        "MessageType": "PLACE_YOUR_BETS",
        "MessageID": "2085"
    }

        return concat( 
            of(socket.message(CurrentBalance)),
            of(socket.message(PlaceYourBets)),
        )
    
} 