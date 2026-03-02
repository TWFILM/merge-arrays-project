import { describe, it, expect } from '@jest/globals';
import { merge } from '../src/merge';

describe('merge function', () => {
  it('should merge 3 arrays correctly', () => {
    const col1 = [1, 3, 5];
    const col2 = [2, 4, 6];
    const col3 = [9, 7, 0]; 
    
    const expected = [0, 1, 2, 3, 4, 5, 6, 7, 9];
    expect(merge(col1, col2, col3)).toEqual(expected);
  });

  it('should handle arrays with different lengths', () => {
    const col1 = [1, 5];
    const col2 = [2, 3, 4, 6];
    const col3 = [10, 8]; 
    
    const expected = [1, 2, 3, 4, 5, 6, 8, 10];
    expect(merge(col1, col2, col3)).toEqual(expected);
  });

  it('should handle empty arrays', () => {
    const col1: number[] = [];
    const col2: number[] = [];
    const col3: number[] = [];
    
    expect(merge(col1, col2, col3)).toEqual([]);
  });

  it('should handle duplicate numbers', () => {
    const col1 = [1, 1, 3];
    const col2 = [1, 2, 2];
    const col3 = [3, 2, 1]; 
    
    const expected = [1, 1, 1, 1, 2, 2, 2, 3, 3];
    expect(merge(col1, col2, col3)).toEqual(expected);
  });
});