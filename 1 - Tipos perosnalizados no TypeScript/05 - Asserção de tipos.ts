/*
  Asserção de tipos:

    Permite definir a tipagem de um objeto quando o TypeScript não consegue inferir.
*/

type UserResponse = {
  id: number;
  name: string;
  avatar: string;
}

// Usando type assertion para consumir APIs e converter tipos de objetos.
let userResponse = {} as UserResponse;