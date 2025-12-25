const login = require('./login');

test('login correcto', () => {
    expect(login("admin", "1234")).toBe(true);
});

test('password incorrecta', () => {
    expect(login("admin", "0000")).toBe(false);
});

test('usuario incorrecto', () => {
    expect(login("user", "1234")).toBe(false);
});

test('campos vacíos', () => {
    expect(login("", "")).toBe(false);
});
