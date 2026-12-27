/*
  Diferença entre Type e Interface:

    É possível sobrescrever interfaces, mas não types.
    
    Types permitem utilizar tipos primitivos para criar tipos customizados, o que não é possível com interfaces. 
    
    A escolha entre usar interface ou type depende do contexto e preferência pessoal.
*/

interface IBaseProduct {
  price: number
}

interface IProduct extends IBaseProduct {
  id: number,
  name: string
}

interface IProduct {
  quantity: number
}

type TBaseProduct = {
  price: number
}

type TProduct = TBaseProduct & {
  id: number,
  name: string
}

let product1: IProduct = { id: 1, name: "Produto 1", price: 500, quantity: 12}
let product2: TProduct = { id: 2, name: "Produto 2", price: 550}

type TypeString = string
type TypeNumber = number

// interface X extends string {}