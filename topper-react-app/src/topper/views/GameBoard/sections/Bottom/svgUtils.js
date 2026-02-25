import React from 'react';
import { isNil, } from 'ramda';
import circleIcon from '../../../../assets/icons/circle_icon.svg';
import circleTextIcon from '../../../../assets/icons/circle_text.svg';

// eslint-disable-next-line react/prop-types
export const TextSVG = ({ text: content, ...props }) => (
  <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontSize="12" fill="#000" {...props}>
    {content}
  </text>
);

// eslint-disable-next-line react/prop-types
export const IconSVG = ({ svg, ...props }) => (<g dangerouslySetInnerHTML={{ __html: svg, }} {...props} />);

export const getCircleSVG = (icon) => (!isNil(icon) ? circleIcon : circleTextIcon);
export const mapSvg = (text, icon) => (svg) => (!isNil(icon) ? svg.replace('{{icon}}', icon)
  : svg.replace('{{text}}', text));
