/* eslint-disable no-console */
export const logDevelopmentError = message => {
  if (process.env.NODE_ENV === 'development') {
    console.error(message);
  }
};