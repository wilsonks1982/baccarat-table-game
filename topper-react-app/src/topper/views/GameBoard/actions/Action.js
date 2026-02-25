import React from 'react';
import {
  string, oneOf, oneOfType, object,
} from 'prop-types';
import { cx, } from '@emotion/css';
import { isObject, } from '../../../../tykhe/utils';
import { Icon, } from '../../../../tykhe/primitives';

import { Container, leftContainerClassName, rightContainerClassName, } from './style';

const Action = ({ icon, align, className, ...props }) => (
  <Container
    className={cx(
      { [leftContainerClassName]: align === 'left', [rightContainerClassName]: align === 'right', },
      className
    )}
    {...{ ...props, }}
  >
    <Icon {...(isObject(icon) ? icon : { svg: icon, })} />
  </Container>
);

Action.propTypes = {
  icon: oneOfType([ string, object, ]),
  align: oneOf([ 'left', 'right', ]),
};

Action.defaultProps = {
  icon: '',
  align: 'left',
};

export default Action;
