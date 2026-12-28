/*
  keyof:

    Recebe um tipo de objeto e cria uma união de tipos literais contendo o nome de todas as suas chaves (propriedades) públicas.

    Na prática, ele funciona como um Object.keys(), mas atua apenas na verificação de tipos em tempo de compilação.
*/

const icons = {
  "home": "./path/home.svg",
  "add": "./path/add.svg",
  "remove": "./path/remove.svg",
}

type Icon = typeof icons

const icon: keyof Icon = "add"