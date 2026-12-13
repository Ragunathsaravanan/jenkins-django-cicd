import { describe, expect, it } from 'vitest';
import { decideRound } from './game.js';
describe('Rock Paper Scissors rules', () => {
  it('rock beats scissors', () => expect(decideRound(1,3)).toBe('win'));
  it('paper beats rock', () => expect(decideRound(2,1)).toBe('win'));
  it('scissors beats paper', () => expect(decideRound(3,2)).toBe('win'));
  it('matching moves tie', () => expect(decideRound(1,1)).toBe('tie'));
  it('returns lose when computer wins', () => expect(decideRound(1,2)).toBe('lose'));
});
