/*
  Omit:

    É um utilitário de tipo (Utility Type) que cria um novo tipo copiando todas as propriedades de um tipo existente, exceto aquelas que você especificar para remover.
*/

interface Book {
  title: string
  pages: number
  author: string
  description: string
}

const book: Omit<Book, "description" | "pages"> = {
  title: "harry potter",
  author: "J K R"
}
