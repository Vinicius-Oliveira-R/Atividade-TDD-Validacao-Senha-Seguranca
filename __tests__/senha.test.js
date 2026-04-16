const validarSenha = require('../src/senha');

describe('Validação de Senha', () => {
  test('Senha com menos de 8 caracteres deve ser inválida', () => {
    expect(validarSenha('Abc1')).toBe(false);
  });


});