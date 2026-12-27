/*
  Intersecção de tipos:

    permite combinar múltiplos tipos em um único tipo usando o operador &. O valor resultante precisa satisfazer todos os tipos combinados ao mesmo tempo.
*/

type Personn = {
  id: number,
  name: string
}

type Teacherr = Person & {
  subjects: string[]
}

type Studentt = Person & {
  age: number
}

let teacherr: Teacher
let studentt: Student