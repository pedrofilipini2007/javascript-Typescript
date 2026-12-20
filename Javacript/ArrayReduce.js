//reduce retorna apenas um valor

//somando os numeros
const numeros = [12,32,5,5,66,89,13,14,16];

const soma = numeros.reduce((acumalador, valor) => //ele ainda pode receber o indice e o array como parametro
{
    acumalador += valor;
    console.log(acumalador, valor)
    return acumalador;
}, 0) //valor inicial do acumulador

console.log(soma);

const pessoas = [
    {nome: "jorge", idade: 30},
    {nome: "emerson", idade: 22},
    {nome: "amanda", idade: 19},
    {nome: "tarcicio", idade: 99},
    {nome: "joao", idade: 250}
];

const oldperson = pessoas.reduce((acumulador, obj) => {
    console.log(acumulador, obj)
    if(acumulador.idade < obj.idade) return obj
    return acumulador
});

console.log(oldperson);

//leetcode probleam
const nums = [1,2,3,4]
const fn = (accum, acur) => accum + acur
var init = 0; 
/*
  @param {number[]} nums
  @param {Function} fn
  @param {number} init
  @return {number}
 */
var reduce = function(nums, fn, init) {

    for(let i = 0; i < nums.length; i++)
    {
        init = fn(init, nums[i])
    }
    return init
};
console.log(reduce(nums, fn, init))