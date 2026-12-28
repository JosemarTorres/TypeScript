/*
  Interface no TypeScript:

    Uma interface em TypeScript é um contrato que descreve a estrutura esperada de um objeto ou classe — quais propriedades e métodos ele deve ter e de que tipos — sem implementar a lógica por trás. Na prática, ela serve para o compilador validar se os dados batem com o formato combinado antes mesmo de o código rodar. 

    Foi criado uma interface chamada product para definir as propriedades de um produto, como ID e nome. Utilizando interfaces, podemos criar tipos personalizados para atender às necessidades dos dados. Ao utilizar a interface Product, conseguimos visualizar e garantir a correta tipagem dos dados do produto. O uso de interfaces facilita a definição e manipulação de tipos de dados personalizados em nossos programas
*/

interface Product1 {
  id: number,
  name: string,
} 

function newProduct1(product: Product1){}

newProduct1({ id: 22, name: "Josse" })