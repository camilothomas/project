import React from 'react';
import styled from 'styled-components';

const InputFieldDiv = styled.div`
    display: flex;
    justify-content: space-around;
    grid-column: 1/5;
    grid-row:2/3;
`;

const FilledField = styled.div`
    margin: 1.5em;
    position: relative;
    display: inline-flex;
    flex-direction: column;
    width: 220px;
    background-color: rgba(0, 0, 0, 0.09);
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
    box-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.42);
    font-family: "Roboto", "Helvetica", "Arial", sans-serif;

    &:hover {
        background-color: rgba(0, 0, 0, 0.13);
    }

    &:focus-within {
        background-color: rgba(0, 0, 0, 0.09);
        box-shadow: inset 0 -2px 0 #3f51b5;
    }
`;

const PinInput = styled.input`
    border: 0;
    margin: 0;
    outline: none;
    background: transparent;
    padding: 27px 12px 10px;
    font: inherit;
    font-size: 16px;
    line-height: 1.1876em;
    color: rgba(0, 0, 0, 0.87);
    width: 100%;
    box-sizing: border-box;

    &::placeholder {
        color: transparent;
    }
`;

const PinLabel = styled.label`
    position: absolute;
    left: 12px;
    top: 20px;
    font-size: 16px;
    line-height: 1;
    color: rgba(0, 0, 0, 0.54);
    pointer-events: none;
    transform-origin: top left;
    transition: color 200ms cubic-bezier(0.0, 0, 0.2, 1), transform 200ms cubic-bezier(0.0, 0, 0.2, 1);

    ${PinInput}:focus + &,
    ${PinInput}:not(:placeholder-shown) + & {
        transform: translate(0, -14px) scale(0.75);
    }

    ${PinInput}:focus + & {
        color: #3f51b5;
    }
`;

function InputField(props) {
    return (
      <InputFieldDiv>
        <form noValidate autoComplete="off">
            <FilledField>
                <PinInput
                    id="filled-basic"
                    type="password"
                    maxLength={4}
                    placeholder=" "
                />
                <PinLabel htmlFor="filled-basic">enter pin</PinLabel>
            </FilledField>
        </form>
      </InputFieldDiv>
    );
}

export default InputField;
