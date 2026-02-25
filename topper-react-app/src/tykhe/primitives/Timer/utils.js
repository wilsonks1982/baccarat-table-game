import { useRef, useEffect } from 'react';
export function useInterval(callback, delay) {
  var savedCallback = useRef();
  var clearCallback = useRef();
  useEffect(function () {
    savedCallback.current = callback;
  }, [callback]);
  useEffect( // eslint-disable-next-line
  function () {
    if (delay !== null) {
      var id = setInterval(function () {
        return savedCallback.current();
      }, delay);

      clearCallback.current = function () {
        return clearInterval(id);
      };

      return clearCallback.current;
    }
  }, [delay]);
  return {
    clear: clearCallback.current
  };
}