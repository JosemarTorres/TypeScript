/*
  Pick:

    é um tipo utilitário nativo do TypeScript que cria um novo tipo selecionando apenas um subconjunto específico de propriedades (Keys) de um tipo existente (Type).
*/

interface Book {
  title: string
  pages: number
  author: string
  description: string
}

interface BookPreview {
  title: string
}

const book1: BookPreview = { title: "TypeScript"}
const book2: Pick<Book, "title" | "pages"> = { title: "TypeScript", pages: 150}