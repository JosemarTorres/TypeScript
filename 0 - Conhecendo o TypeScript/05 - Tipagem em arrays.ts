/*
  Tipagem em arrays:

    Podemos explicitar o tipo de dados que a lista irá conter, como uma lista de strings ou de números. Isso pode ser feito utilizando colchetes para representar um array. 
    
    A tipagem explícita, também conhecida como anotação de tipo, permite definir claramente o conteúdo da lista. Além disso, o TypeScript pode inferir o tipo com base nos valores atribuídos, facilitando a tipagem das listas.
*/

// Tipagem explícita ou anotação de tipo 
let names: string[] = ["Jose", "Su", "Adrya"]
let numbers: number[] = [1, 2, 3, 4, 5]

// Inferência de tipo
let products = [1, "2", true]