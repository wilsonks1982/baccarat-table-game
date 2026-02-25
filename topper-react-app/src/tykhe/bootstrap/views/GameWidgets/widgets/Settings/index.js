import React, { Suspense, lazy } from 'react';
import { func, bool } from 'prop-types';
import { cx } from '@emotion/css';
import { connect } from 'react-redux';
import { Toggle, Icon, Bowser } from '../../../../../primitives';
import { applySpec } from 'ramda';
import { useIntl } from '../../../../hooks';
import mediaActions from '../../../../store/actions/media';
import chatActions from '../../../../store/actions/chat';
import { allowVideoQualitySwitchSelector, gameSoundsSelector, isChatMutedSelector } from '../../../../store/selectors';
import { Container, Item, mobileItemClassName, Label, Action } from './style';
import soundIcon from '../../../../assets/icons/sound.svg';
import QualitySelect from './QualitySelect';
const VolumeAdjustment = /*#__PURE__*/lazy(() => import('../../../../components/VolumeAdjustment'));
const isHandheld = Bowser.mobile || Bowser.tablet;

const Settings = ({
  toggleSound,
  sounds,
  toggleChatMute,
  isChatMuted,
  allowVideoQualitySwitch
}) => {
  const {
    hideOtherPlayersChat,
    gameSounds,
    adjustVolume
  } = useIntl({
    keys: {
      hideOtherPlayersChat: 'games_ui.hide_other_players_chat',
      gameSounds: 'games_ui.enable_game_sounds',
      adjustVolume: 'games_ui.adjust_volume'
    }
  });
  return /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(Item, {
    className: cx({
      [mobileItemClassName]: isHandheld
    })
  }, /*#__PURE__*/React.createElement(Label, null, hideOtherPlayersChat), /*#__PURE__*/React.createElement(Action, null, /*#__PURE__*/React.createElement(Toggle, {
    onToggle: () => {
      toggleChatMute();
    },
    defaultOn: isChatMuted
  }))), /*#__PURE__*/React.createElement(Item, {
    className: cx({
      [mobileItemClassName]: isHandheld
    })
  }, /*#__PURE__*/React.createElement(Label, null, gameSounds), /*#__PURE__*/React.createElement(Action, null, /*#__PURE__*/React.createElement(Toggle, {
    onToggle: () => {
      toggleSound();
    },
    defaultOn: sounds
  }))), !isHandheld && /*#__PURE__*/React.createElement(Item, {
    className: cx({
      [mobileItemClassName]: isHandheld
    })
  }, /*#__PURE__*/React.createElement(Label, null, adjustVolume), /*#__PURE__*/React.createElement(Action, null, /*#__PURE__*/React.createElement(Icon, {
    svg: soundIcon,
    size: 24
  }), /*#__PURE__*/React.createElement(Suspense, {
    fallback: null
  }, /*#__PURE__*/React.createElement(VolumeAdjustment, null)))), allowVideoQualitySwitch ? /*#__PURE__*/React.createElement(QualitySelect, null) : null);
};

Settings.propTypes = {
  toggleSound: func,
  toggleChatMute: func,
  sounds: bool,
  isChatMuted: bool,
  allowVideoQualitySwitch: bool
};
Settings.defaultProps = {
  toggleSound: () => {},
  toggleChatMute: () => {}
};
const {
  sound
} = mediaActions;
const {
  mute
} = chatActions;
const mapStateToProps = applySpec({
  sounds: gameSoundsSelector,
  isChatMuted: isChatMutedSelector,
  allowVideoQualitySwitch: allowVideoQualitySwitchSelector
});
const mapDispatchToProps = {
  toggleSound: sound.toggle,
  toggleChatMute: mute.toggle
};
export default connect(mapStateToProps, mapDispatchToProps)(Settings);