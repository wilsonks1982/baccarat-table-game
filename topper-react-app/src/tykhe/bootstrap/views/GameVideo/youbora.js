import { VIDEO } from '../../../constants/es';
import Youbora from 'youbora-adapter-nanostreamh5live/src/sp';
import { YOUBORA_ACCOUNT_ID } from '../../store/constants/video';
Youbora.Log.logLevel = Youbora.Log.Level.SILENT;
export const YouboraPlugin = new Youbora.Plugin({
  accountCode: YOUBORA_ACCOUNT_ID
}); // eslint-disable-next-line camelcase

export const getYouboraEvents = ({
  clientId,
  operatorId
}, // eslint-disable-next-line camelcase
{
  dealer_name,
  id
}, {
  rendition,
  label
}) => {
  const {
    VERSION,
    REACT_APP_GAME_NAME
  } = process.env;
  const options = {
    'content.isLive': true,
    'content.title': REACT_APP_GAME_NAME,
    'content.id': label,
    'app.releaseVersion': VERSION,
    'user.name': clientId,
    // eslint-disable-next-line camelcase
    'extraparam.1': id,
    // eslint-disable-next-line camelcase
    'extraparam.2': dealer_name,
    // eslint-disable-next-line camelcase
    'extraparam.3': window.location.host,
    'extraparam.4': operatorId,
    'content.rendition': rendition
  };
  YouboraPlugin.setOptions(options);

  if (!YouboraPlugin.getAdapter()) {
    // eslint-disable-next-line new-cap
    YouboraPlugin.setAdapter(new Youbora.adapters.nanoStreamH5Live(null));
  }

  const YouboraEvent = YouboraPlugin.getAdapter().fireEvent.bind(YouboraPlugin.getAdapter());

  const logVideoEvent = (eventName, event) => {
    YouboraEvent(eventName, event);
  };

  return {
    [VIDEO.ON_LOADING]: event => logVideoEvent(VIDEO.ON_LOADING, event),
    [VIDEO.ON_PLAY]: event => logVideoEvent(VIDEO.ON_PLAY, event),
    [VIDEO.ON_READY]: event => logVideoEvent(VIDEO.ON_READY, event),
    [VIDEO.ON_PAUSE]: event => logVideoEvent(VIDEO.ON_PAUSE, event),
    [VIDEO.ON_MUTE]: event => logVideoEvent(VIDEO.ON_MUTE, event),
    [VIDEO.ON_UNMUTE]: event => logVideoEvent(VIDEO.ON_UNMUTE, event),
    [VIDEO.ON_VOLUME_CHANGE]: event => logVideoEvent(VIDEO.ON_VOLUME_CHANGE, event),
    [VIDEO.ON_WARNING]: event => logVideoEvent(VIDEO.ON_WARNING, event),
    [VIDEO.ON_STREAM_INFO_UPDATE]: event => logVideoEvent(VIDEO.ON_STREAM_INFO_UPDATE, event),
    [VIDEO.ON_STREAM_INFO]: event => logVideoEvent(VIDEO.ON_STREAM_INFO, event),
    [VIDEO.ON_STOP_BUFFERING]: event => logVideoEvent(VIDEO.ON_STOP_BUFFERING, event),
    [VIDEO.ON_START_BUFFERING]: event => logVideoEvent(VIDEO.ON_START_BUFFERING, event),
    [VIDEO.ON_STATS]: event => logVideoEvent(VIDEO.ON_STATS, event),
    [VIDEO.ON_ERROR]: event => logVideoEvent(VIDEO.ON_ERROR, event)
  };
};