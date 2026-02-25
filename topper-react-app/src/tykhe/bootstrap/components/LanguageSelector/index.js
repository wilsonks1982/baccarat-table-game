function _extends() {
  _extends =
    Object.assign ||
    function (target) {
      for (var i = 1; i < arguments.length; i++) {
        var source = arguments[i];
        for (var key in source) {
          if (Object.prototype.hasOwnProperty.call(source, key)) {
            target[key] = source[key];
          }
        }
      }
      return target;
    };
  return _extends.apply(this, arguments);
}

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

import React, { PureComponent, createRef } from "react";
import { connect } from "react-redux";
import { applySpec } from "ramda";
import { string, arrayOf, shape, func } from "prop-types";
import {
  Bowser,
  Icon,
  Scrollable,
  createPortalComponent,
} from "../../../components";
import languageIcon from "../../assets/icons/language.svg";
import checkmarkIcon from "../../assets/icons/checkmark.svg";
import localeActions from "../../store/actions/locale";
import {
  languagesSelector,
  currentLanguageSelector,
} from "../../store/selectors";
import {
  Container,
  StyledSelect,
  StyledOption,
  Select,
  Option,
  Li,
  Visual,
  Text,
  Primary,
  CHECKMARK_MARGIN,
  CHECKMARK_WIDTH,
  CONTAINER_OFFSET,
} from "./style";
const languageShape = shape({
  code: string,
  label: string,
});
const LanguagePortal = createPortalComponent("picker-container");

class LanguageSelector extends PureComponent {
  constructor() {
    super();

    _defineProperty(this, "anchorRef", /*#__PURE__*/ createRef());

    _defineProperty(this, "onEnter", () => {
      this.setState({
        showPortal: true,
      });
    });

    _defineProperty(this, "onLeave", () => {
      this.setState({
        showPortal: false,
      });
    });

    _defineProperty(this, "onChange", (code) => {
      if (code !== this.props.currentLanguage.code) {
        this.props.setLanguage({
          code,
        });
      }
    });

    _defineProperty(this, "updatePosition", () => {
      const target = this.anchorRef.current;

      if (!target) {
        return;
      }

      const { left, top } = target.getBoundingClientRect();
      const { left: parentLeft, top: parentTop } = document
        .getElementById("app")
        .getBoundingClientRect();
      const offsetY = (top - parentTop) / window.scaleRatio - CONTAINER_OFFSET;
      const offsetX = (left - parentLeft) / window.scaleRatio;
      this.setState({
        style: {
          top: `${offsetY}px`,
          left: `${offsetX}px`,
        },
      });
    });

    this.state = {
      style: {},
      showPortal: false,
    };
  }

  componentDidMount() {
    this.updatePosition();
  }

  componentDidUpdate(_, prevState) {
    if (!prevState.showPortal && this.state.showPortal) {
      this.updatePosition();
    }
  }

  render() {
    const { languages, currentLanguage, ...props } = this.props;
    const { showPortal, style } = this.state;
    return /*#__PURE__*/ React.createElement(Bowser, null, ({ isHandheld }) =>
      isHandheld
        ? /*#__PURE__*/ React.createElement(
            Li,
            props,
            /*#__PURE__*/ React.createElement(
              Visual,
              null,
              /*#__PURE__*/ React.createElement(Icon, {
                size: 24,
                svg: languageIcon,
              })
            ),
            /*#__PURE__*/ React.createElement(
              Text,
              null,
              /*#__PURE__*/ React.createElement(
                Primary,
                null,
                currentLanguage.label
              )
            ),
            /*#__PURE__*/ React.createElement(
              Select,
              {
                onChange: (e) => this.onChange(e.target.value),
                defaultValue: currentLanguage.code,
              },
              languages.map(({ label, code }) =>
                /*#__PURE__*/ React.createElement(
                  Option,
                  {
                    key: label,
                    value: code,
                  },
                  label
                )
              )
            )
          )
        : /*#__PURE__*/ React.createElement(
            Li,
            _extends({}, props, {
              innerRef: this.anchorRef,
              onMouseEnter: this.onEnter,
              onMouseLeave: this.onLeave,
            }),
            /*#__PURE__*/ React.createElement(
              Visual,
              null,
              /*#__PURE__*/ React.createElement(Icon, {
                size: 24,
                svg: languageIcon,
              })
            ),
            /*#__PURE__*/ React.createElement(
              Text,
              null,
              /*#__PURE__*/ React.createElement(
                Primary,
                null,
                currentLanguage.label
              )
            ),
            showPortal &&
              /*#__PURE__*/ React.createElement(
                LanguagePortal,
                null,
                /*#__PURE__*/ React.createElement(
                  Container,
                  {
                    style: style,
                  },
                  /*#__PURE__*/ React.createElement(
                    Scrollable,
                    null,
                    /*#__PURE__*/ React.createElement(
                      StyledSelect,
                      {
                        "data-e2e": "language-selector",
                      },
                      languages.map(({ label, code }) => {
                        const checked = code === currentLanguage.code;
                        return /*#__PURE__*/ React.createElement(
                          StyledOption,
                          {
                            "data-e2e": `language-selector-option-${label.toLowerCase()}`,
                            "data-selected": checked,
                            key: label,
                            checked: checked,
                            onClick: () => {
                              this.onChange(code);
                            },
                          },
                          checked &&
                            /*#__PURE__*/ React.createElement(Icon, {
                              size: CHECKMARK_WIDTH,
                              style: {
                                marginRight: CHECKMARK_MARGIN,
                              },
                              svg: checkmarkIcon,
                            }),
                          label
                        );
                      })
                    )
                  )
                )
              )
          )
    );
  }
}

LanguageSelector.propTypes = {
  languages: arrayOf(languageShape),
  currentLanguage: languageShape,
  setLanguage: func,
};
const mapStateToProps = applySpec({
  languages: languagesSelector,
  currentLanguage: currentLanguageSelector,
});
const { locale } = localeActions;
const mapDispatchToProps = {
  setLanguage: locale.change,
};
export default connect(mapStateToProps, mapDispatchToProps)(LanguageSelector);
