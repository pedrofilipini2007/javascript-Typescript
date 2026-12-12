//Relembrando como funciona atribuição vis desestruturação

let a = 'a';   // B
let b = 'b';   // C
let c = 'c';   // A

const inverso = ['b','c','a']; // array de origem
[a,b,c] = inverso; // -> o que esta a esquerda do sinal de igual é a desestruturação e a direita o array de origem

//console.log(a,b,c);

const frutas = ["banana", "Maçã", "cebola", "manga", "Ciriguela", "Abacate", "feijão", "arroz"]; //array de strings
const [um, dois , tres, ...resto] = frutas; //atribuição por desestruturação 
// (...) rest pega o restante do array que ainda não foi atribuido 

console.log(um, dois, tres)
console.log(resto)

//                  0        1        2
//                0 1 2    0 1 2    0 1 2
const numeros = [[1,2,3], [4,5,6], [7,8,9]];
const [[],[],[, oito, ]] = numeros;
const [lista1, lista2, lista3] = numeros;

console.log(oito);
console.log(lista2);
console.log(lista1[2]);

// try solve leetcode probleam

let nums = [1, 2, 3];

function concat (nums){
console.log(nums);

nums = [...nums, ...nums]; // ... Spread, como nenhum valor do array foi atribuido ainda.
console.log(nums);
}
concat(nums);
