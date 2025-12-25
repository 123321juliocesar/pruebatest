function login(usuario, password) {
    if (!usuario || !password) {
        return false;
    }

    const usuarioValido = "admin";
    const passwordValido = "1234";

    return usuario === usuarioValido && password === passwordValido;
}

module.exports = login;
