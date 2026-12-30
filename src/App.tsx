import {Show, type Component} from 'solid-js';
import {styled} from 'solid-styled-components';
import {GlobalStyles, vars} from './css';
import {Jar} from './Jar';
import {jar, sortedEntries, usersById} from './signals/store';
import {Create} from './Jar/Create';

const Background = styled('div')({
  // Needed when in big screen
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

  height: '100dvh',
  width: '100dvw',
  backgroundColor: vars.background,
});

const Container = styled('div')({
  // Small tablet
  maxHeight: '900px',
  maxWidth: '600px',
  height: '100%',
  width: '100%',
});

export const App: Component = () => {
  const show = () => {
    if (jar()) {
      const {state} = sortedEntries[0];

      return state === 'ready' && state === usersById[0].state;
    }

    return false;
  };

  return (
    <>
      <GlobalStyles />
      <Background>
        <Container>
          <Show when={!jar()}>
            <Create />
          </Show>
          <Show when={show()}>
            <Jar />
          </Show>
        </Container>
      </Background>
    </>
  );
};
