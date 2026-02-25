import React from "react";
import { func, array, string } from "prop-types";
import { cx } from "@emotion/css";
import {
  RadioButtonLabel,
  Label,
  RadioButton,
  Input,
  checked,
  RadioButtonBullet,
} from "./style";

const RadioSelect = ({ options, groupName, selectedValue, onChange }) =>
  options.map(({ value, label }, index) =>
    /*#__PURE__*/ React.createElement(
      React.Fragment,
      {
        key: index,
      },
      /*#__PURE__*/ React.createElement(
        RadioButtonLabel,
        {
          tabIndex: -1,
          htmlFor: value,
        },
        /*#__PURE__*/ React.createElement(Label, null, label),
        /*#__PURE__*/ React.createElement(
          RadioButton,
          {
            className: cx({
              [checked]: selectedValue === value,
            }),
          },
          /*#__PURE__*/ React.createElement(RadioButtonBullet, null)
        )
      ),
      /*#__PURE__*/ React.createElement(Input, {
        type: "radio",
        tabIndex: -1,
        name: groupName,
        value: value,
        checked: selectedValue === value,
        onChange: onChange,
        id: value,
      })
    )
  );

RadioSelect.propTypes = {
  onChange: func,
  options: array,
  groupName: string,
  selectedValue: string,
};
export default RadioSelect;
