import { SalesPerson } from './sales-person';

describe('SalesPerson', () => {
  it('should create an instance', () => {
    expect(new SalesPerson('John', 'Doe', 'john@example.com', 100000)).toBeTruthy();
  });
});
