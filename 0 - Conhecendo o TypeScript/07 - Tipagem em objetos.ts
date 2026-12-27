/*
  Tipagem de objetos:

    A tipagem de objetos permite identificar erros de forma mais eficiente e facilita o desenvolvimento, garantindo maior segurança no código. Também veremos como utilizar objetos como parâmetros de funções, proporcionando mais flexibilidade na passagem de argumentos.
*/

let user: { name: string, age: number, avatarUrl?: string } = { name: "Rodrigo", age: 17 }

/*
function signIn(email: string, password: string) {
    // Lógica de conectar usuário na aplicação
}

signIn("rodrigo@email.com", "123")
*/

function signIn({email, password}:{email: string, password: string}) {
    // Lógica de conectar usuário na aplicação
    console.log("Usuário " + email + " conectado!")
}

signIn({ email: "rodrigo@email.com", password: "123" })