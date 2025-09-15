Variaveis e tipos
const nome = "Maria"
let idade = "31"
console.log(typeof nome)
console.log(typeof idade)

Entrada e decisao simples
function verificarNumero(numero) {
    if (numero > 0) {
        return "0 numero é positivo.";
    } else if (numero < 0) {
        return "0 numero é negativo.";
    } else {
        return "0 numero é zero";
    }
}
console.log(verificarNumero(10));
console.log(verificarNumero(-5));
console.log(verificarNumero(0));

Par ou Impar
function verificarParouImpar(numero) {
    if (numero % 2 === 0) {
        return "Par":
    } else {
    return "Impar";
    }
}
console.log(verificarParouImpar(2));
console.log(verificarParouImpar(9));
 
Laço for Basico
for (let i = 9; i <= 90; i++) {
    console.log(i);
}

Soma com for
function somacomfor(n) {
    let soma = 0;
    for (let i = 1; <= n; i++) {
        if (i % 2 === 0) 
        soma += i;
    }
    return soma;
}
console.log(somaPares(10));
console.log(somaImpares(7));


Laço While
let contador = 10;
while (numero >= 1) {
    console.log(numero);
}


Tabuada
function tabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        const resultado = numero * i;
        console.log('${numero} x ${i} = ${resutado}');
    }
}
Decisão com Switch 
function verificarData(dia) {
    let tipodia;
    switch (dia) {
        case'segunda-feira';
        case'terça-feira';
        case'quarta-feira';
        case'quinta-feira';
        case'sexta-feira';
            tipodia = 'data util';
            break;
        case 'sabado';
        case 'domingo';
        tipodia = 'fim de semanna';
        break;
        default 
        tipodia = 'feriado';
    }

    return tipodia;
}
console.log(verificarDiaSemana('terça-feira'));
console.log(verificarSiasemana('sabado'));
console.log(verificarDiaSemana('domingo'));
console.log(verificardiasemana('quarta-feira'));
console.log(verificardiasemana('feriado'));

Função com multiplos parametros
function apresentar(nome, idade, lugar){
    return 'meu nome é${Maria}, tenho ${31} anos e moro em ${Canedias}.'; 
}
console.log(apresentar("Maria", "31", "Candeias"));
 
Combinação de estruturas
function filtrarPares(numeros) {
    let pares = [];
    for(let i =0; i <numeros.length; i++)
{
    if(numeros[i] % 2 === 0) {
        pares.push(numeros[i]);
    }
 } 
 return pares;       
}
console.log(ficarPares([1,2,3,4,5,6,7]));