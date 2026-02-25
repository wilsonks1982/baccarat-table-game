export const localeKeys = {
    selectTipAmount: 'games_ui.select_tip_amount',
    tipFailed: 'games_ui.tip_not_sent',
    tip: 'games_ui.tip',
    thankYou: 'general.thank_you',
    tipTheDealer: 'general.tip_the_dealer'
  };
  export const TIPS_STATUS = {
    INITIAL: 'INITIAL',
    FAILURE: 'FAILURE',
    SUCCESS: 'SUCCESS'
  };
  const {
    INITIAL,
    FAILURE,
    SUCCESS
  } = TIPS_STATUS;
  export const statusLocaleKeysMap = {
    [INITIAL]: 'selectTipAmount',
    [FAILURE]: 'tipFailed',
    [SUCCESS]: 'thankYou'
  };