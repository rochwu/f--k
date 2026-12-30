import {
  TextField,
  TextFieldInputProps,
  TextFieldRootProps,
} from '@kobalte/core/text-field';
import {Component, JSX} from 'solid-js';

import './style.css';
import {vars} from '@/css';

export type TextProps = Pick<
  TextFieldRootProps,
  'onChange' | 'defaultValue' | 'value'
> & {
  style?: JSX.CSSProperties;
  label?: JSX.Element;
  autofocus?: boolean;
  invalid?: boolean;
};

export const Text: Component<TextProps> = (props) => {
  return (
    <TextField
      class="text-field"
      onChange={props.onChange}
      defaultValue={props.defaultValue}
      value={props.value}
      validationState={props.invalid ? 'invalid' : 'valid'}
    >
      <TextField.Label class="text-field__label" style={{'font-size': '24px'}}>
        {props.label}
      </TextField.Label>
      <TextField.Input
        autofocus={props.autofocus}
        class="text-field__input"
        style={{height: vars.select.fontSize, ...props.style}}
      />
    </TextField>
  );
};
