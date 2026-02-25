/* eslint-disable react/prop-types */
import React from 'react';
import { clamp, } from 'ramda';
import Path from './Path';

import { NEUTRAL_COLOR, } from '../../constants/colors';

const VIEWBOX_SIZE = 100;

function extendData(data, total) {
  let lastSegmentEnd = 0;

  return data.map(({ value, ...entry }) => {
    const percentage = (value / total) * 100;
    const degrees = clamp(-359.99, 359.99, (360 * percentage) / 100);
    const startOffset = lastSegmentEnd;
    lastSegmentEnd += degrees;
    return {
      count: value,
      degrees,
      startOffset,
      percentage,
      ...entry,
    };
  });
}

function renderSegments(data) {
  return data.map((dataEntry, index) => (
    <Path
      key={dataEntry.key || index}
      cx={VIEWBOX_SIZE / 2}
      cy={VIEWBOX_SIZE / 2}
      startAngle={dataEntry.startOffset}
      lengthAngle={dataEntry.degrees}
      radius={VIEWBOX_SIZE / 2}
      lineWidth={VIEWBOX_SIZE / 2}
      stroke={dataEntry.color}
      fill="none"
      data={dataEntry}
    />
  ));
}

export default function PieChart({ total, data, ...props }) {
  return (
    <svg viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`} width="100%" height="100%" {...props} data-total={total}>
      {total ? (
        renderSegments(extendData(data, total))
      ) : (
        <circle cx={VIEWBOX_SIZE / 2} cy={VIEWBOX_SIZE / 2} r={VIEWBOX_SIZE / 2} fill={NEUTRAL_COLOR} />
      )}
    </svg>
  );
}
