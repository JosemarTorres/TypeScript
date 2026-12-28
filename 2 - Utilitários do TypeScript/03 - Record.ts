/*
  Record:

    É um tipo utilitário embutido que constrói um objeto cujas chaves seguem o tipo Keys e todos os valores seguem o tipo Type. 
    
    Ele funciona como um mapa ou dicionário tipado, garantindo que cada propriedade definida tenha exatamente o formato esperado.
*/

// Cria um objeto onde todas as chaves são strings e os valores são números.
const scores: Record<string, number> = {
  "Josemar": 10,
  "teste": 0
}

// Limitar valores.
type Profile = "admin" | "user" | "guest"

const user: Record<Profile, number> = {
  admin: 1,
  user: 2,
  guest: 3
}

// Objetos personalizados
interface User {
  name: string
  email: string,
}

const users: Record<number, User> = {
  1: { name: "Jose", email: "Jose@email.com"  },
  2: { name: "Su", email: "Su@email.com"  },
}