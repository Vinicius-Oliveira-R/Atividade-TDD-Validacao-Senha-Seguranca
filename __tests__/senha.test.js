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

    test('Senha sem números deve ser inválida', () => {
        expect(validarSenha('Abcdefgh')).toBe(false);
    });

    test('Senha com 8 ou mais caracteres, incluindo letras maiúsculas, minúsculas e números deve ser válida', () => {
        expect(validarSenha('Abc12345')).toBe(true);
    }); 

    test('Senha sem caracteres especiais deve ser válida', () => {
        expect(validarSenha('Abc12345')).toBe(true);
    });

    test('Senha com espaços deve ser inválida', () => {
        expect(validarSenha('Abc 12345')).toBe(false);
    });

    test('Senha nula ou indefinida deve ser inválida', () => {
        expect(validarSenha(null)).toBe(false);
        expect(validarSenha(undefined)).toBe(false);
    });

    test('Senha com caracteres especiais deve ser válida', () => {
        expect(validarSenha('Abc12345!')).toBe(true);
    });

});