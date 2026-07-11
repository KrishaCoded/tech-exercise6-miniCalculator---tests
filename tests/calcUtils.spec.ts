import { expect, test } from 'vitest';
import {evaluate } from '../src/calculatorUtils';

//Vitest unit testing to check math formulas work under the hood
test('performs basic math calculations correctly', () => {
    expect(evaluate('10','5','+')).toBe('15');
    expect(evaluate('20', '4', '/')).toBe('5');
    expect(evaluate('6', '7', '*')).toBe('42');
    expect(evaluate('12', '4', '-')).toBe('8');
})


//check Edge cases
test('handles division by zero cleanly', () => {
    expect(evaluate('5', '0', '/')).toBe('Error');
});