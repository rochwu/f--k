import {vars} from '@/css';
import {styled} from 'solid-styled-components';

const Container = styled('div')({
  fontSize: '12px',
  color: vars.progress,
});

export const Hint = () => {
  return <Container>abcdefghijklmnopqrstuvwxyz 0123456789 -</Container>;
};
