import { validarUsuario } from '../src/gestaoLogin.js';
import assert from 'node:assert';



describe('Testando a gestão de Logins', () =>{
    describe('Tetando a função validarUsuario', () => {
        it ('Validar se foi inserido login e senha corretas', () =>{
            const loginInformado = 'augusto@gmail.com';
            const senhaInformada = 111222;

            const retornoUsuario = validarUsuario(loginInformado, senhaInformada);

            assert.equal(retornoUsuario, "Logado com sucesso.");
        }),

        it ('Validar se foi inserido login ou senha incorretas', function(){

            const loginInformado = 'pedrinho@gmail.com';
            const senhaInformada = 5555;

            const retornoUsuario = validarUsuario(loginInformado, senhaInformada);

            assert.equal(retornoUsuario, "Usuário não encontrado.");
        }),
        it ('Deve retornar "Usuário não encontrado" quando o usuário com login inválido e senha valida', () => {

            const loginInformado = 'ttttt@gmail.com';
            const senhaInformada = 111222;

            const retornoUsuario = validarUsuario(loginInformado, senhaInformada);

            assert.equal(retornoUsuario, "Usuário não encontrado.");
        })

    })
   
})