/*
  Restringindo valores:

    utilizando o type para restringir os valores disponíveis em uma variável. Ao definir os valores possíveis, como "small", "medium" e "large", podemos limitar as opções aceitáveis.
    
    Isso ajuda a evitar erros e garantir que apenas os valores desejados sejam utilizados. Ao utilizar essa estratégia, podemos restringir as opções disponíveis e garantir a consistência dos dados utilizados em nosso código.
*/

type Size = "small" | "medium" | "large"

let size: Size

size = "small"