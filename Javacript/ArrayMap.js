//Map é uma função call back que retorna sempre um array, com a mesma quantidade de elementos
//O Map pega três coisas do array, o valor, o indice e o proprio o array, você não precisa usar td


//dobrando os numeros
const numeros = [12,32,5,5,66,89,13,14,16];
const numerosdobrados = numeros.map(valor => valor * 2);
console.log(numerosdobrados);


const pessoas = [
    {nome: "jorge", idade: 30},
    {nome: "emerson", idade: 22},
    {nome: "amanda", idade: 19},
    {nome: "tarcicio", idade: 99},
    {nome: "joao", idade: 25}
];

const pessoas_nome = pessoas.map(obj => obj.nome);
console.log(pessoas_nome);

const pessoas_semnome = pessoas.map(obj => (({idade: obj.idade})));
console.log(pessoas_semnome);

const pessoas_id = pessoas.map((obj, indice) => {
    const newobj = {...obj};
    newobj.id = indice + 1;
    return newobj;
})
console.log(pessoas_id);

//leetcode probleam
function plusone(n) { return n + 1; }

arr = [1,2,3]

for(let i = 0 ; i < arr.length; i++)
{
    arr[i] = plusone(arr[i]);
}
console.log(arr)