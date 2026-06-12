const tabu = document.querySelector("#tabu"); //pegando o valor da div principal
const num = document.querySelector("#number1"); //pegando o valor do nr que sera multiplicado
const multi = document.querySelector("#number2"); //pegando o valor do nr que sera o multiplicador
const result = document.querySelector("#result"); //valor da div que apresentara o resultado

const resultado = (number1, number2) => { //variavel com uma arrow function para a efetuar o calculo
    result.innerHTML =""; //limpando o html da div de resultado

    for(let i = 1; i <= number2; i++) { //loop onde recebera os itens e serao feitos os calculos
        const final = number1 * i;//variavel que ira multiplicar os valores digitados
    
        result.innerHTML += `<p>${number1} x ${i} = ${final}</p>`; //apresentando no html o resultado
    }
}

tabu.addEventListener("submit", (e) => { //evento para que o submit funcione
    e.preventDefault();//utilizado para cancelar o padrao de um html

    const num2 = +num.value; //tornando o nr multiplicado em um nr inteiro
    const multi2 = +multi.value; //tornando o nr multiplicador em um nr inteiro

    if(!num2 || !multi2) return; //se não houver um nr digitado retorne o valor antigo
    resultado(num2, multi2);
})