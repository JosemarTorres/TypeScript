/*
  Union Types:

    A importância de considerar cenários em que uma variável pode ter mais de um tipo, como quando pode ser uma string, null ou outro tipo. 
    
    Vamos aprender como usar o operador de união de tipos, representado pelo pipe (|), para permitir que a variável aceite diferentes tipos de valores. Essa técnica é útil para lidar com situações em que uma variável pode ter múltiplos tipos.
*/

// Variável criada para armazenar a resposta de uma consulta no BD ou uma API externa.
let response: string | null

response = "Teste"
response = null