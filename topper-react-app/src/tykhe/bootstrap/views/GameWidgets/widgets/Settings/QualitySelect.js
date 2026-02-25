import React, { useMemo, useCallback } from 'react';
import { applySpec, isEmpty } from 'ramda';
import { videoStreamsEntriesSelector, videoCDNListSelector, selectedStreamQualitySelector } from '../../../../store/selectors';
import { useAppState, useIntl } from '../../../../hooks';
import videoActions from '../../../../store/actions/video';
import analyticsActions from '../../../../store/actions/analytics';
import { QualitySelectTitle } from './style';
import RadioSelect from '../../../../components/RadioSelect';
import { VIDEO_QUALITY_SET } from '../../../../store/constants/analytics';
const spec = applySpec({
  streamEntries: videoStreamsEntriesSelector,
  videosList: videoCDNListSelector,
  selectedStreamQuality: selectedStreamQualitySelector
});
const intlSpec = {
  keys: {
    auto: 'games_ui.quality_auto',
    videoQuality: 'games_ui.quality_title',
    veryHigh: 'games_ui.quality_very_high',
    high: 'games_ui.quality_high',
    medium: 'games_ui.quality_medium',
    low: 'games_ui.quality_low',
    veryLow: 'games_ui.quality_very_low'
  }
};
const {
  video
} = videoActions;
const {
  analytics
} = analyticsActions; // Based on the number of streams, we will render different quality settings

const QUALITIES = {
  auto: 1,
  veryHigh: 4,
  high: 2,
  medium: 3,
  low: 2,
  veryLow: 5
};

const QualitySelect = () => {
  const locales = useIntl(intlSpec);
  const [{
    streamEntries,
    selectedStreamQuality,
    videosList
  }, dispatch] = useAppState(spec); // We render qualities based on the number of streams

  const options = useMemo(() => Object.keys(QUALITIES).filter(quality => QUALITIES[quality] <= streamEntries.length).map(quality => ({
    label: locales[quality],
    value: quality
  })), [streamEntries, locales]);
  const setQuality = useCallback(e => {
    // We decrement in order to sync streamEntries with options which contains 'auto' as first entry
    const index = options.findIndex(option => option.value === e.target.value) - 1; // Index === -1 means we are on auto quality
    // eslint-disable-next-line no-shadow

    const selectedStreamQuality = index === -1 ? null : streamEntries[index];
    dispatch(video.set({
      selectedStreamQuality
    }));
    dispatch(analytics.push({
      event: VIDEO_QUALITY_SET,
      // eslint-disable-next-line camelcase
      click_type: options[selectedStreamQuality ? selectedStreamQuality.index + 1 : 0].value
    }));
  }, [streamEntries, options, dispatch]);

  if (options.length === 1 || !isEmpty(videosList.top)) {
    return null;
  }

  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(QualitySelectTitle, null, locales.videoQuality), /*#__PURE__*/React.createElement(RadioSelect, {
    options: options,
    onChange: setQuality,
    selectedValue: options[selectedStreamQuality ? selectedStreamQuality.index + 1 : 0].value,
    groupName: "quality-select"
  }));
};

export default QualitySelect;