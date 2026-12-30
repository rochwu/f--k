import {vars} from '@/css';
import {
  IconCircleCheckFilled,
  IconCircleDashedCheck,
  IconCircleDashedPlus,
  IconCirclePlusFilled,
  IconDice6Filled,
} from '@tabler/icons-solidjs';
import {Component, createSignal, Index} from 'solid-js';
import {styled} from 'solid-styled-components';
import {Button} from '../Button';
import {JarNameLabel, UserNameLabel} from './Labels';
import {Text, TextProps} from './Text';
import {Hint} from './Hint';
import {gen} from './gen';
import {save} from './save';

type Props = {};

const Container = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  gap: vars.gap,
  height: '100%',
  width: '100%',
});

const Flex = styled('div')({
  display: 'flex',
  flexDirection: 'row',
  position: 'relative',
  gap: vars.gap,
});

const Row = styled(Flex)({
  width: '100%',
});

export const Create: Component<Props> = () => {
  const [users, setUsers] = createSignal<string[]>(['', '']);

  const [jarName, setJarName] = createSignal(gen());
  const [taken, setTaken] = createSignal(false);
  const [saving, setSaving] = createSignal(false);

  const create = async () => {
    if (!savable() || saving()) {
      return;
    }

    const name = jarName();

    setSaving(true);

    const result = await save({
      jarName: name,
      users: users()
        .map((user) => user.trim())
        .filter(Boolean),
    });

    if (result === 'saved') {
      // Reloads the page, so that the store loads the new jar
      window.location.search = new URLSearchParams({where: name}).toString();

      return;
    }

    setTaken(result === 'taken' && name === jarName());
    setSaving(false);
  };

  const changeJarName: TextProps['onChange'] = (raw) => {
    // URL friendly
    const sanitized = raw.replace(/\s+/g, '-').toLowerCase();

    if (sanitized.match(/^[a-z0-9-]*$/)) {
      setJarName(sanitized);
      setTaken(false);
    }
  };

  const regen = () => {
    setJarName(gen());
    setTaken(false);
  };

  const lastFilled = () => {
    return !!users().at(-1);
  };

  const add = () => {
    if (lastFilled()) {
      setUsers((prev) => [...prev, '']);
    }
  };

  const savable = () => {
    const players = users();

    return !!jarName() && !!players[0].trim() && !!players[1].trim();
  };

  return (
    <Container>
      <Row>
        <Text
          label={<JarNameLabel />}
          value={jarName()}
          onChange={changeJarName}
          invalid={taken()}
          autofocus
        />
      </Row>
      <Row style={{'justify-content': 'space-between'}}>
        <Hint />
        <Flex>
          <Button icon={IconDice6Filled} onPointerDown={regen} />
          <Button
            icon={savable() ? IconCircleCheckFilled : IconCircleDashedCheck}
            onPointerDown={create}
          />
        </Flex>
      </Row>
      <Index each={users()}>
        {(user, index) => {
          const change: TextProps['onChange'] = (value) => {
            setUsers((previous) => {
              return [
                ...previous.slice(0, index),
                value,
                ...previous.slice(index + 1),
              ];
            });
          };

          return (
            <Row>
              <Text
                label={
                  <UserNameLabel
                    number={index + 1}
                    required={index === 0 || index === 1}
                  />
                }
                defaultValue={user()}
                onChange={change}
              />
            </Row>
          );
        }}
      </Index>
      <Row style={{'justify-content': 'end'}}>
        <Button
          icon={lastFilled() ? IconCirclePlusFilled : IconCircleDashedPlus}
          onPointerDown={add}
        />
      </Row>
    </Container>
  );
};
