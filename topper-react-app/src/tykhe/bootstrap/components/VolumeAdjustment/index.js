function _defineProperty(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    obj[key] = value;
  }
  return obj;
}

import React, { Component } from "react";
import debounce from "lodash.debounce";
import { connect } from "react-redux";
import { Slider } from "../../../primitives";
import { applySpec } from "ramda";
import { func, object } from "prop-types";
import mediaActions from "../../store/actions/media";
import { volumeSelector } from "../../store/selectors";

class VolumeAdjustment extends Component {
  constructor(props) {
    super(props);

    _defineProperty(
      this,
      "updateVolume",
      debounce(
        () => {
          const { value } = this.state;
          const { volume, setVolume } = this.props;

          if (value !== volume.value) {
            setVolume({
              value,
              muted: parseInt(value, 10) === 0,
            });
          }
        },
        100,
        {
          leading: true,
        }
      )
    );

    _defineProperty(this, "onChange", (e) => {
      this.setState(
        {
          value: e.target.value,
        },
        this.updateVolume
      );
    });

    this.state = {
      value: props.volume.value,
    };
  }

  render() {
    const { muted } = this.props.volume;
    return /*#__PURE__*/ React.createElement(Slider, {
      value: muted ? 0 : this.state.value,
      min: 0,
      max: 100,
      onChange: this.onChange,
    });
  }
}

VolumeAdjustment.propTypes = {
  setVolume: func,
  volume: object,
};
const { volume } = mediaActions;
const mapStateToProps = applySpec({
  volume: volumeSelector,
});
const mapDispatchToProps = {
  setVolume: volume.set,
};
export default connect(mapStateToProps, mapDispatchToProps)(VolumeAdjustment);
