/*Preciso de uma função capaz de receber duas entradas: 
Login e Senha. Ela deverá navegar em um lista pre-existente, 
com 3 usuários e então retornar o texto “Logado com sucesso.” 
caso exista um usuário com login e senha iguais aos informados. 
Caso não exista um usuário com login e senha informados, 
uma mensagem dizendo “Usuário não encontrado.” deverá ser exibida.*/


const usuarios = [
    {
        nome: 'Pedro',
        login: 'pedro@gmail.com',
        senha: 123456
    },
    {
        nome: 'Maria',
        login: 'maria@gmail.com',
        senha: 654321
    },
    {
        nome: 'Augusto',
        login: 'augusto@gmail.com',
        senha: 111222
    }

];


export function validarUsuario (login, senha){
   /* let resultado = "Usuário não encontrado.";
    usuarios.forEach(function(usuario) {
        if(usuario.login == login && usuario.senha == senha) {
            resultado = "Logado com sucesso.";
        }
    });
    return resultado;*/ //abaixo outro exemplo
    for (let usuario of usuarios){
        if (usuario.login == login && usuario.senha == senha){
            return 'Logado com sucesso.';
        }
    }
    return 'Usuário não encontrado.';
}