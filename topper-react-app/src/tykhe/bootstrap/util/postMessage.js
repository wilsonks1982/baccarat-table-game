export const POST_MESSAGES = {
    OPEN_TABLE: 'open_table',
    CASHIER: 'cashier',
    CLOSE_GAME: 'close_game',
    RC_CHOICE: 'rc_choice'
  }; 
  
export const postMessage = (params = {}, stringify = true) => {
    try {
      const parent = window !== window.parent ? window.parent : window.opener;
      if (!parent) return;
      parent.postMessage(stringify ? JSON.stringify(params) : params, '*');
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn(`Post message failed for ${params.msg}`, e);
    }
};