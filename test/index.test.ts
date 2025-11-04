import test from 'ava';
import { addition } from '../src/index';

test('addition of 2 number must return the right number', (t) => {
  const resultat = addition(10, 15);
  t.is(resultat, 25);
});
