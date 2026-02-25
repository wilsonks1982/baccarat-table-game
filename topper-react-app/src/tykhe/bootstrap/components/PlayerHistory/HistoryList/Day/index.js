import React, { memo, useCallback, useEffect, useState } from 'react';
import { array, bool, func, number, object, oneOfType, string } from 'prop-types';
import { cx } from '@emotion/css';
import { Spinner } from '../../../../../components';
import { Collapsible, Icon } from '../../../../../primitives';
import Entry from '../Entry';
import { Body, Cell, dayCell, dayNumberCell, expandedDayNumberCell, expandedSection, fixedWidth, Header, iconCell, loadingMoreRoundsStyle, mobileDayCell, mobileHeader, monthCell, Section, ShowMoreRoundsBtn, Spacer, squareCell } from './style';
import { arrowDownIcon, arrowUpIcon } from '../../icons';
import { ENTRY_DESKTOP_HEIGHT, ENTRY_MOBILE_HEIGHT, MARGIN, SHOW_MORE_ROUNDS_HEIGHT } from '../../../../constants/history'; // eslint-disable-next-line max-len

const getBodyHeight = ({
  length
}, height, allRoundsDisplayed) => length * height + length * MARGIN + MARGIN + (allRoundsDisplayed ? 0 : SHOW_MORE_ROUNDS_HEIGHT + MARGIN);

const Day = ({
  date,
  expanded,
  entries,
  roundDetails,
  dayNo,
  day,
  month,
  onToggle,
  onEntryClick,
  labels,
  isHandheld,
  showDetailedView,
  allRoundsDisplayed,
  onShowMore
}) => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(false);
  }, [entries, allRoundsDisplayed, showDetailedView]);
  const handleOnClick = useCallback(d => {
    if (!loading) onShowMore(d);
    setLoading(true);
  }, [loading, onShowMore]);
  return /*#__PURE__*/React.createElement(Section, {
    className: cx({
      [expandedSection]: expanded
    })
  }, /*#__PURE__*/React.createElement(Header, {
    className: cx({
      [mobileHeader]: isHandheld
    }),
    onClick: () => onToggle(date)
  }, /*#__PURE__*/React.createElement(Cell, {
    className: cx(dayNumberCell, squareCell, {
      [expandedDayNumberCell]: expanded
    })
  }, dayNo), /*#__PURE__*/React.createElement(Cell, {
    className: cx(monthCell, fixedWidth)
  }, month), /*#__PURE__*/React.createElement(Cell, {
    className: cx(dayCell, {
      [mobileDayCell]: isHandheld
    })
  }, day), /*#__PURE__*/React.createElement(Spacer, null), /*#__PURE__*/React.createElement(Cell, {
    className: cx(squareCell, iconCell)
  }, /*#__PURE__*/React.createElement(Icon, {
    disabled: isHandheld,
    svg: expanded ? arrowUpIcon : arrowDownIcon
  }))), /*#__PURE__*/React.createElement(Collapsible, {
    duration: 0.27,
    collapsed: !expanded,
    from: 0,
    to: getBodyHeight(entries, isHandheld ? ENTRY_MOBILE_HEIGHT : ENTRY_DESKTOP_HEIGHT, allRoundsDisplayed)
  }, /*#__PURE__*/React.createElement(Body, null, entries.map((entry, i) => /*#__PURE__*/React.createElement(Entry, {
    key: `${entry.roundId}-${i}`,
    entry,
    details: roundDetails[entry.roundId],
    labels,
    onEntryClick: showDetailedView ? onEntryClick : () => {},
    isHandheld,
    disabled: !showDetailedView
  })), !allRoundsDisplayed && /*#__PURE__*/React.createElement(ShowMoreRoundsBtn, {
    className: cx({
      [loadingMoreRoundsStyle]: loading
    }),
    onClick: () => handleOnClick(date)
  }, loading ? /*#__PURE__*/React.createElement(Spinner, {
    size: SHOW_MORE_ROUNDS_HEIGHT - 4
  }) : labels.showMore))));
};

Day.propTypes = {
  date: string,
  entries: array,
  roundDetails: object,
  dayNo: oneOfType([number, string]),
  day: string,
  month: string,
  onToggle: func,
  onEntryClick: func,
  expanded: bool,
  labels: object,
  isHandheld: bool,
  showDetailedView: bool,
  allRoundsDisplayed: bool,
  onShowMore: func
};
Day.defaultProps = {
  entries: [],
  roundDetails: {},
  onToggle: () => {},
  onEntryClick: () => {},
  showDetailedView: true,
  onShowMore: () => {}
};
export default /*#__PURE__*/memo(Day);