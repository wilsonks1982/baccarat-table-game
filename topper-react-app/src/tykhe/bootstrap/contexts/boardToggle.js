import React, { createContext, useState, useCallback, memo, useMemo } from 'react';

const BoardToggleContext = /*#__PURE__*/createContext();

export function BoardToggleProvider(props) {
  const [toggled, setToggled] = useState(false);
  const toggle = useCallback(value => {
    setToggled(typeof value === 'undefined' ? !toggled : value);
  }, [toggled]);
  const contextValue = useMemo(() => ({
    toggled,
    toggle
  }), [toggled, toggle]);
  return /*#__PURE__*/React.createElement(BoardToggleContext.Provider, {
    value: contextValue
  }, props.children);
}


export const Provider = /*#__PURE__*/memo(BoardToggleProvider);

export const {
  Consumer
} = BoardToggleContext;

export default BoardToggleContext;