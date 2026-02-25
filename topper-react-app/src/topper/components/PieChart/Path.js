/* eslint-disable react/prop-types */
import React from 'react';
import { makePathCommands, degreesToRadians, } from './utils';

export default function Path({
  cx,
  cy,
  startAngle,
  lengthAngle,
  radius,
  lineWidth,
  reveal,
  title,
  data,
  ...props
}) {
  const pathCommands = makePathCommands(cx, cy, startAngle, lengthAngle, radius / 2);
  const strokeDasharray = degreesToRadians(radius / 2) * Math.abs(lengthAngle);
  const strokeDashoffset = strokeDasharray * 2;

  return (
    <path
      d={pathCommands}
      strokeWidth={lineWidth}
      strokeDasharray={strokeDasharray}
      strokeDashoffset={strokeDashoffset}
      {...props}
      data-count={data.value}
      data-value={data.percentage.toFixed(1)}
      data-degrees={data.degrees}
      data-label={data.label}
    />
  );
}
