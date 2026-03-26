import { DiscountPipe } from './discount-pipe';

describe('Discount', () => {
  it('create an instance', () => {
    const pipe = new DiscountPipe();
    expect(pipe).toBeTruthy();
  });
});
