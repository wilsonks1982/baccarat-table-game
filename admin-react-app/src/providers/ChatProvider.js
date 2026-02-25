import { array, func, object, bool } from 'prop-types';
import { connect } from 'react-redux';
import { applySpec, unless, compose, prop, reject, equals } from 'ramda';


import chatActions from '../store/actions/pfm/chat';
import { ROOM, SUPPORT, PRESENCE } from '../store/constants/chat';
import { userSelector, roomMessagesSelector, supportMessagesSelector, chatConfigSelector, userCanChatSelector } from '../store/selectors';

const shouldShowPresence = config => () => prop('showPlayerPresence')(config);

const isPresenceMessage = compose(equals(PRESENCE), prop('type'));

const getMessages = ({
  chat,
  chatConfig
}) => props => compose(unless(shouldShowPresence(chatConfig), reject(isPresenceMessage)), prop(chat))(props);

const ChatProvider = ({
  me,
  children,
  messageRequest,
  chatConfig,
  userCanChat,
  ...props
}) => children({
  getProps: (chat = ROOM) => ({
    me,
    userCanChat,
    messages: getMessages({
      chat,
      chatConfig
    })(props),
    onSubmit: message => messageRequest({
      chat,
      message
    })
  })
});

ChatProvider.defaultProps = {
  me: {},
  [ROOM]: [],
  [SUPPORT]: [],
  chatConfig: {},
  messageRequest: () => {},
  userCanChat: true
};
ChatProvider.propTypes = {
  me: object,
  [ROOM]: array,
  [SUPPORT]: array,
  chatConfig: object,
  messageRequest: func,
  userCanChat: bool
};
const mapStateToProps = applySpec({
  me: userSelector,
  [ROOM]: roomMessagesSelector,
  [SUPPORT]: supportMessagesSelector,
  chatConfig: chatConfigSelector,
  userCanChat: userCanChatSelector
});
const {
  message
} = chatActions;
const mapDispatchToProps = {
  messageRequest: message.request
};
export default connect(mapStateToProps, mapDispatchToProps)(ChatProvider);