/*
  Type:

    O recurso type é utilizado para criar tipos personalizados em TypeScript.
*/

type Product = {
  id: number,
  name: string
}

function newProduct(product: Product){
}

newProduct({ id: 1, name: "Produto x"})


type SelectResponse = Product[] | null

function selectProducts(): SelectResponse {
  return null
}