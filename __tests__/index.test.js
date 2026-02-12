
const greet = require('../index');

test('greets user with name', () => {
  expect(greet('Chinmay')).toBe('Hello, Chinmay!');
});
