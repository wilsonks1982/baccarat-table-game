import React from 'react';
import {
  string, number, oneOfType, object, node,
} from 'prop-types';

import { Container, Label, } from './style';

const BetSectorLabel = ({ label, width, height, labelStyle, ...rest }) => (
  <foreignObject
    width={width}
    height={height}
  >
    <Container {...rest}>
      <Label dangerouslySetInnerHTML={{ __html: label, }} style={labelStyle} />
    </Container>
  </foreignObject>
);

BetSectorLabel.propTypes = {
  label: oneOfType([ string, node, ]),
  width: oneOfType([ string, number, ]),
  height: oneOfType([ string, number, ]),
  labelStyle: object,
};

export default BetSectorLabel;
