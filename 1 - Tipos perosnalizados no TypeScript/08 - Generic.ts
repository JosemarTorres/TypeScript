/*
  Generics:
   
    no TypeScript é utilizado para tornar a tipagem mais flexível. 
    
    Os generics permitem definir o tipo em tempo de execução, diferentemente do union, que oferece opções flexíveis, mas não exige a mesma tipagem. 
    
    É possível definir um tipo padrão para o generic, caso não seja especificado. A utilização de generics é comum em diversas bibliotecas e tecnologias, como React e Axios, facilitando a flexibilidade e consistência na tipagem.
*/

/**
 * S => state
 * T => type
 * K => key
 * V => value
 * E => element
 */

// Se nenhum do dois tipos for escolhido, o "=" indica que o tipo será string 
function useState<T extends number | string = string>() {
    let state: T;

    function get(){
        return state;
    }

    function set(newValue: T){
        state = newValue;
    }

    return {get, set};
}

// Diferente do union, à partir do momento que o tipo for declarado, ele deve ser respeitado.
let newState = useState<string>();
newState.get();
newState.set("Rodrigo");
// newState.set(123);
newState.set("Amanda");

