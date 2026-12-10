import { add } from '../src/calculator.js';

describe('Addition Tests', () => {

    test('should add two numbers correctly', () => {
        expect(add(5, 3)).toBe(8);
    });

    test('should add negative numbers', () => {
        expect(add(-2, -3)).toBe(-5);
    });

    test('should add zero', () => {
        expect(add(10, 0)).toBe(10);
    });

});