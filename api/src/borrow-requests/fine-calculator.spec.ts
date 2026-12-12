
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-01T12:00:00.000Z');

  it('returns zero when a book is returned on time', () => {
    const returnDate = new Date('2026-12-01T12:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, 100)).toBe(0);
  });

  it('calculates a fine for a late return', () => {
    const returnDate = new Date('2026-12-04T12:00:00.000Z');

    expect(calculateFine(dueDate, returnDate, 100)).toBe(300);
  });
});
