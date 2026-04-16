const validarSenha = require('../src/senha');

describe('Validação de Senha', () => {
  test('Senha com menos de 8 caracteres deve ser inválida', () => {
    expect(validarSenha('Abc1')).toBe(false);
  });

    test('Senha sem letras maiúsculas deve ser inválida', () => {   
    expect(validarSenha('abc12345')).toBe(false);
  });

    test('Senha sem letras minúsculas deve ser inválida', () => {
        expect(validarSenha('ABC12345')).toBe(false);
    });
});