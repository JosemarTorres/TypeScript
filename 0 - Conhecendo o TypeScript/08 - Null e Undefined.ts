/*
  Null e Undefined:

    O undefined é usado quando uma variável não tem valor atribuído, enquanto o null indica intencionalmente a ausência de valor.
*/

// undefined
let value: number
value = 12
console.log(value)

let user1 = {
  name: "Rodrigo"
}

// console.log(user.email)

// null (ausência intencional de valor)
let email = null
console.log(email)

if (!email){
    console.log("Informe o e-mail!")
}