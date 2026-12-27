/*
  Tipagem em funções:
  
    Vamos aprender como definir tipos para parâmetros e retorno de funções, destacando a importância de explicitar os tipos para evitar erros. 
    
    Você vai ver como o TypeScript sugere tipos adequados e alerta sobre possíveis problemas, como retorno inesperado. Também veremos a diferença entre funções nomeadas e funções anônimas, exemplificando a tipagem em ambos os casos.
*/

function sum(x: number, y: number): number{
  const result = x + y
  console.log("Resultado = " + result)

  return result
}

const result = sum(7, 8)

const showMessage = (name: string): string => {
  const message = "Olá " + name

  return message
}
showMessage("Josemar Torres")

