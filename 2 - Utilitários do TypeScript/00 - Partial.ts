/*
  Partial:

    É um tipo utilitário nativo do TypeScript que constrói um novo tipo tornando todas as propriedades de um tipo ou interface original opcionais.
*/

interface User {
  id: number,
  name: string,
  email: string
}

const newUser: User = {
  id: 789,
  name: "jose",
  email: "jose@email.com"
}

const updateUser: Partial<User> = {
  name: "Josemar Torres",
}