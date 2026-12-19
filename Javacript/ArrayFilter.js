
const numeros = [12,32,5,5,66,89,13,14,16];

//Filter é uma função call back que retorna sempre um array, com a mesma quantidade ou menos de elementeos
//Função call back quer dizer que ela itera todos os itens do array

//O filter pega três coisas do array, o valor, o indice e o proprio o array, você não precisa usar td

/*function callbackFilter (valor, indice, array){
    console.log(valor, indice, array);

    return valor > 12;
}*/

//const numerosFilter = numeros.filter(callbackFilter);

const numerosFilter = numeros.filter( valor => valor > 12); 
//como eu só pego o valor, não preciso usar colchetes e como a função só tem uma lina não precisa de {}
//nem de return
//console.log(numerosFilter);

const pessoas = [
    {nome: "jorge", idade: 30},
    {nome: "emerson", idade: 22},
    {nome: "amanda", idade: 19},
    {nome: "tarcicio", idade: 99},
    {nome: "joao", idade: 25}
];

const pessoas_filter1 = pessoas.filter(objeto => objeto.nome.length > 5)
console.log(pessoas_filter1)

const pessoas_filter2 = pessoas.filter(objeto => objeto.idade > 22)
console.log(pessoas_filter2)

const pessoas_filter3 = pessoas.filter(objeto => objeto.nome.toLowerCase().endsWith('a'))
console.log(pessoas_filter3)

//leetcode probleam
//inputs 1
const nums = [3,2,2,3];
const val = 3

var removeElement = function(nums, val) {
    const filter_nums = nums.filter( numero => numero != val)
    for(let i = 0 ; i < filter_nums.length ; i++ ){
        nums[i] = filter_nums[i]
    }
    return filter_nums.length;
};
console.log(removeElement(nums, val))



