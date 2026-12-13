//declarando funções


//function hosting
// permite chamar a função antes de ela ser declarada
ola();
function ola() {
    console.log('ola');
}

//function Expression
//permite declarar uma constante como uma função
//o nome da função se torna a da constante
const souJogador = function() {
    console.log('sou jogador');
}
souJogador();

//Arrow function
//Outra forma de declarar uma função
const arrowfunction = () => {
    console.log('sou uma flexa funcional');
}

//declarando uma função dentro de um objeto
const pessoa = {
    andar() {
        console.log('estou andando');
    },
    comer(){
        console.log('estou comendo');
    },
    comer_andando(){
     this.andar();
     this.comer();
    }
}

pessoa.comer_andando();