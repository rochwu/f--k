import {
  IconTag,
  IconTipJar,
  IconUserSquareRounded,
} from '@tabler/icons-solidjs';
import {Component, Show} from 'solid-js';
import {Letters} from './Letters';
import {styled} from 'solid-styled-components';
import {vars} from '@/css';

type RequiredProps = {
  required?: boolean;
};

const RequiredContainer = styled('div')({
  color: vars.progress,
});

const Required: Component<RequiredProps> = (props) => {
  return (
    <Show when={props.required}>
      <RequiredContainer>*</RequiredContainer>
    </Show>
  );
};

export const JarNameLabel = () => {
  return (
    <>
      <IconTipJar />
      <IconTag />
      <Letters>?</Letters>
      <Required required />
    </>
  );
};

type UserNameLabel = {
  number: number;
} & RequiredProps;

export const UserNameLabel: Component<UserNameLabel> = (props) => {
  return (
    <>
      <Letters>{`${props.number}`}</Letters>
      <IconUserSquareRounded />
      <IconTag />
      <Letters>?</Letters>
      <Required required={props.required} />
    </>
  );
};
