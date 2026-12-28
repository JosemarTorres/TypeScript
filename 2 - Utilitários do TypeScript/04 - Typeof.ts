/*
  Typeof:

    Captura a estrutura de tipo de uma variável, objeto ou função em tempo de compilação, além de manter seu comportamento padrão do JavaScript em tempo de execução.
*/

interface Product {
  id: number
  name: string
  quantity: number
}


const product1: Product = { id: 1, name: "Produto 1", quantity: 3}

const product2: typeof product1 = { id: 2, name: "Produto 2", quantity: 5}