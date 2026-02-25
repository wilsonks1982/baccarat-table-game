import React, { memo } from 'react';
import { useIntl } from '../../hooks';
import { Container } from './style';
const intlSpec = {
  keys: {
    label: 'general.game_info_version'
  }
};

const GameVersion = () => {
  const {
    label
  } = useIntl(intlSpec);
  return /*#__PURE__*/React.createElement(Container, null, label);
};

export default /*#__PURE__*/memo(GameVersion);