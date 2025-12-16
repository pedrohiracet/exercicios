function ex1(){
    nome = document.getElementById('ex1-nome').value
    document.getElementById('ex1-saida').innerHTML = 'Olá '+nome+'!'
}

function someOsNumeros(){
    // Insira o JavaScript aqui
    n1 = Number(document.getElementById('n1').value)
    n2 = Number(document.getElementById('n2').value)
    soma = n1+n2
    document.getElementById('saida1').innerHTML = soma
}

function verificarNumero(){
    // Insira o JavaScript aqui
    numero = Number(document.getElementById('numero').value)
    if(numero > 0){
        document.getElementById('saida2').innerHTML = "<p class='acerto'>ACESSO LIBERADO</p>"
    }else if(numero < 0){
        document.getElementById('saida2').innerHTML = "<p class='erro'>ACESSO NEGADO</p>"
    }else{
        document.getElementById('saida2').innerHTML = "<p>NEUTRO</p>"
    }
}

function ex4(){
    // Insira o JavaScript aqui
}

function ex5(){
    // Insira o JavaScript aqui
}