import React, { createContext, } from 'react';
import StatsProvider from '../providers/Stats';

const StatsContext = createContext();

export const Provider = (props) => (
  <StatsProvider>
    {({ stats, }) => <StatsContext.Provider {...props} value={{ stats, }} />}
  </StatsProvider>
);

export const { Consumer, } = StatsContext;
export default StatsContext;
