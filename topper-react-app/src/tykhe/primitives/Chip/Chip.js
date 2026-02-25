import React, { useState, useRef, useLayoutEffect, useCallback, Fragment } from 'react';
import { oneOfType, number, string, object, func, bool } from 'prop-types';

import { SIZES } from '../../constants/es';
import { theme } from '../theme';
import { Container } from './style';
     

const palette = theme.palette
const DEFAULT_CHIP_SIZE = SIZES.CHIP_SIZE
const DEFAULT_OFFSET = 2;

const BASE_FONT_SIZE = 36;
const MAX_SIZE = 76;



export function Chip({
    showValue,
    value,
    color,
    img,
    size,
    displayValue,
    selected,
    disabled,
    onClick,
    offset,
    className,
    ...rest
}) {

    const [ fontSize, setFontSize, ] = useState(BASE_FONT_SIZE);
    const textNode = useRef(null);
    const maxSize = MAX_SIZE - offset * 2;

    useLayoutEffect(function () {
        if (textNode.current) {
          const textLength = textNode.current.textLength.baseVal.value.toFixed(0);
          const newFontSize = textLength > maxSize ? BASE_FONT_SIZE / textLength * maxSize : BASE_FONT_SIZE;
          setFontSize(newFontSize);
        }
      }, [value, displayValue, maxSize]);

    const handleOnClick = useCallback(function () {
        if (!disabled) {
          onClick();
        }
      }, [disabled, onClick]);

    return (
        <Container
            data-e2e="chip-value"
            {...rest}
            width={size}
            height={size}
            style={{
                ...{filter: selected ? 'drop-shadow(0 0 10px #ffffff)': ''},
                opacity: disabled ? 0.4 : 1,
                cursor: disabled ? 'auto' : 'pointer',
                ...rest.style
            }}
            viewBox={"0 0 10 10"}
            onClick={handleOnClick}
            data-selected={selected}
            data-value={value}
            data-color={color}
            data-disabled={disabled}
        >
            <svg viewBox={"0 0 80 80"}>
                <image height={"100%"} width={"100%"} xlinkHref={img} href={img} />
                {showValue && (
                    <Fragment>
                        <text fill={"#000"} x={40} y={40} fontSize={fontSize} textAnchor={"middle"} dominantBaseline={"central"} lengthAdjust={"spacing"}>
                            {displayValue || value}
                        </text>
                        <text fontSize={BASE_FONT_SIZE} textAnchor={"middle"} dominantBaseline={"central"} lengthAdjust={"spacing"} ref={textNode} style={{visibility:'hidden', position:'absolute'}}>
                            {displayValue || value}
                        </text>
                    </Fragment>

                )}
            </svg>

        </Container>
    )
};

Chip.propTypes = {
    showValue: bool,
    value: oneOfType([number, string]),
    color: string,
    img: string.isRequired,
    size: number,
    onClick: func,
    selected: bool,
    disabled: bool,
    className: string,
    displayValue: oneOfType([number, string]),
    offset: number
};

Chip.defaultProps = {
    showValue: true,
    onClick: function onClick() {},
    size: DEFAULT_CHIP_SIZE,
    color: palette.primary,
    selected: false,
    disabled: false,
    offset: DEFAULT_OFFSET
};

export default Chip;