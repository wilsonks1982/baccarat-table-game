import React, { useMemo } from 'react';
import { number, bool, node } from 'prop-types';
import { Wrapper } from './style';

var getTransitionRule = function getTransitionRule(duration) {
  return "height ".concat(duration, "s ease-in-out");
};

var Collapsible = function Collapsible(_ref) {
  var children = _ref.children,
      collapsed = _ref.collapsed,
      duration = _ref.duration,
      from = _ref.from,
      to = _ref.to;
  var style = useMemo(function () {
    return {
      transition: getTransitionRule(duration),
      height: collapsed ? from : to
    };
  }, [collapsed, duration, from, to]);
  return /*#__PURE__*/React.createElement(Wrapper, {
    style: style
  }, children);
};

Collapsible.propTypes = {
  children: node,
  collapsed: bool.isRequired,
  duration: number,
  from: number.isRequired,
  to: number.isRequired
};
Collapsible.defaultProps = {
  duration: 0.5
};
export default Collapsible;