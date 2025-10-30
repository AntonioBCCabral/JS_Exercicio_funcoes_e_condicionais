// Soma dois números:

const somaArrow = (a, b) => a + b;
console.log(somaArrow(25, 67));

const subtraiArrow = (a, b) => a - b;
console.log(subtraiArrow(92, 67));

const multiplicaArrow = (a, b) => a * b;
console.log(multiplicaArrow(8, 7));

const divideArrow = (a, b) => a / b;
console.log(divideArrow(56, 8));

// Função que recebe dois números e imprime operações no console
function executarOperacoes(num1, num2) {
    // Adição
    console.log("Adição: " + num1 + " + " + num2 + " = " + (num1 + num2));
    
    // Subtração
    console.log("Subtração: " + num1 + " - " + num2 + " = " + (num1 - num2));
    
    // Multiplicação
    console.log("Multiplicação: " + num1 + " * " + num2 + " = " + (num1 * num2));
    
    // Divisão (verificando divisão por zero)
    if (num2 !== 0) {
        console.log("Divisão: " + num1 + " / " + num2 + " = " + (num1 / num2));
    } else {
        console.log("Divisão: Impossível dividir por zero");
    }
    
    // Módulo (resto da divisão)
    console.log("Módulo: " + num1 + " % " + num2 + " = " + (num1 % num2));
}

// Exemplo de uso da função
executarOperacoes(69, 23);
