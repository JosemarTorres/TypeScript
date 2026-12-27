/*
  Como estender interfaces ?

    O conceito de extensão de interfaces é utilizado para reaproveitar propriedades comuns em uma nova interface.
*/

interface Person {
  id: number,
  name: string,
}

interface Teacher extends Person {
  subjects: string[]
}

interface Student extends Person {
  age: number
}

let teacher: Teacher = { id: 8876, name: "Jose", subjects: ["Math", "Bio"] }

let student: Student = { id: 1122, name: "Jose", age: 14 }
