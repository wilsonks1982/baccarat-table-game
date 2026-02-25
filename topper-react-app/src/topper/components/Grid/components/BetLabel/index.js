import React from 'react';
import { Label, } from './style';

const BetLabel = ({ children, ...rest }) => (
  <Label {...rest}>
    <span>
      {children}
    </span>
  </Label>
);

export default BetLabel;
