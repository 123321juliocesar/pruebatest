const esPrimo = require('./numerosprimos');

test('2 es primo', () => {
    expect(esPrimo(2)).toBe(true);
});

test('4 no es primo', () => {
    expect(esPrimo(4)).toBe(false);
});
