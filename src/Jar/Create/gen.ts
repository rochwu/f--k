import {adjectives} from './adjectives';
import {nouns} from './nouns';

export const gen = () => {
  const adjective1 = adjectives[Math.floor(Math.random() * adjectives.length)];
  const adjective2 = adjectives[Math.floor(Math.random() * adjectives.length)];
  const thing = nouns[Math.floor(Math.random() * nouns.length)];

  return `${adjective1}-${adjective2}-${thing}`;
};
